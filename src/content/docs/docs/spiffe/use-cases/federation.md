---
title: Federate trust domains
description: Verify workloads across separately operated trust domains without forcing every team into a single central authority.
sidebar:
  label: Federation
  order: 70
---

Federation lets independently operated SPIFFE trust domains verify each other's workload identities. Each domain keeps its own authority, but publishes trust material that another domain can use for verification.

## Pattern

1. Each environment operates its own trust domain.
2. Domains exchange trust bundles.
3. A workload in one domain presents an SVID to a workload in another domain.
4. The receiving workload verifies the remote SVID and authorizes the SPIFFE ID according to local policy.

## Why use it

- Useful for multi-cluster, multi-cloud, partner, or acquired-company environments.
- Avoids a single central CA for all parties.
- Keeps authorization local while enabling cross-domain authentication.

## Design rule

Federation is not permission by itself. It allows verification of remote identity; authorization still needs explicit policy.
