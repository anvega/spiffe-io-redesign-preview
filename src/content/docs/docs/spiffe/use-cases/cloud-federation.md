---
title: Service to GCP or Azure
description: Use a workload's SPIFFE identity as the source identity for cloud access across provider-specific credential exchanges.
sidebar:
  label: GCP or Azure
  order: 50
---

SPIFFE can serve as the identity layer before a cloud-specific token exchange. A workload proves its SPIFFE identity, then a federation layer or broker obtains provider-native credentials for the target cloud.

## Pattern

1. The workload obtains an SVID from the Workload API.
2. A federation layer validates the issuer, trust bundle, audience, and SPIFFE ID.
3. The workload receives a provider-native credential scoped to the required cloud resource.
4. Cloud IAM policy remains tied back to workload identity.

## Why use it

- One workload identity model can span Kubernetes, VMs, and non-cloud environments.
- Application teams do not carry long-lived provider credentials.
- Authorization and audit can be mapped back to SPIFFE IDs.

## Implementation note

The exact exchange path depends on the provider configuration. The important architectural rule is to keep SPIFFE as the source identity and avoid embedding cloud credentials into the workload.
