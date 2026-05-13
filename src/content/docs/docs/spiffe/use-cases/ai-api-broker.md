---
title: Service to Anthropic or another external API
description: Use SPIFFE to let a service call Anthropic or another external API without storing the provider API key in the application.
sidebar:
  label: External API broker
  order: 20
---

Many external providers expect a provider-specific API key rather than a SPIFFE identity. SPIFFE still helps: put the provider credential behind a broker that verifies workload identity before making the outbound call or minting a short-lived downstream token.

## Pattern

1. The workload gets a JWT-SVID or X.509-SVID from the Workload API.
2. The workload calls an internal API broker.
3. The broker verifies the SVID and trust bundle.
4. The broker authorizes the SPIFFE ID against policy.
5. The broker calls the external API using a protected provider credential, or exchanges the SVID for a short-lived scoped token.

## Why use it

- Application deployments do not carry third-party API keys.
- Policy is expressed over SPIFFE IDs, not over ad hoc service names.
- Audit, quota, routing, and provider-token management are centralized.

## Example identity policy

```text
spiffe://prod.example/ai/summarizer may call anthropic.messages.create
spiffe://prod.example/support/classifier may call anthropic.messages.create with lower quota
spiffe://staging.example/* may not use production provider credentials
```

## Notes

This pattern does not require the external provider to natively understand SPIFFE. The broker is the translation boundary between SPIFFE identity and the provider-specific credential model.
