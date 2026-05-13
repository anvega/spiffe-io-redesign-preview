---
title: SPIFFE use cases
description: Practical patterns for using SPIFFE identities across services, clouds, databases, external APIs, and federated trust domains.
sidebar:
  label: Overview
  order: 10
---

SPIFFE is most useful when a workload needs to prove what it is to something outside its immediate runtime: another service, a cloud provider, a database, a message broker, a signing service, a SaaS API, or a workload in another trust domain.

The pattern is consistent: the workload receives a short-lived SVID after runtime attestation, and the receiving system either verifies that SVID directly or exchanges it for the target system's native credential.

This section focuses on SPIFFE-level patterns, not only SPIRE-specific deployment mechanics.

## Pattern catalog

- [Service to Anthropic or another external API](/docs/spiffe/use-cases/ai-api-broker/)
- [Service to AWS](/docs/spiffe/use-cases/aws/)
- [Service to Postgres with X.509 identity](/docs/spiffe/use-cases/postgres-x509/)
- [Service to GCP or Azure](/docs/spiffe/use-cases/cloud-federation/)
- [Service to service mTLS](/docs/spiffe/use-cases/service-to-service/)
- [Federation across trust domains](/docs/spiffe/use-cases/federation/)

## The design principle

SPIFFE does not require every target system to understand SPIFFE natively. Some targets verify SVIDs directly. Others need a proxy, broker, federation provider, or credential-exchange layer. In both cases, the application starts from the same fact: it has a short-lived, attested workload identity issued at runtime.
