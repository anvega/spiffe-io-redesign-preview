---
title: Service to AWS
description: Exchange a workload's SPIFFE identity for AWS access without static access keys.
sidebar:
  label: AWS
  order: 30
---

A workload can use SPIFFE identity as the source of truth for AWS access. The common pattern is to expose or bridge JWT-SVIDs through an OIDC-compatible issuer and configure AWS IAM to trust selected subjects.

## Pattern

1. The workload obtains a JWT-SVID.
2. AWS IAM is configured to trust the issuer and selected identity claims.
3. The workload, or a broker acting for it, exchanges the token for an AWS role session.
4. AWS authorization is then handled by the role policy.

## Why use it

- Deletes static AWS access keys from application configuration.
- Lets platform security map `spiffe://...` identities to IAM roles.
- Works for workloads outside AWS as long as the federation path is reachable and trusted.

## Design rule

Map narrow SPIFFE IDs to narrow AWS roles. Avoid broad wildcard identity-to-role mappings unless the role itself is tightly constrained.

## Related guide

See the existing guide for [OIDC federation with AWS](/docs/keyless/oidc-federation-aws/).
