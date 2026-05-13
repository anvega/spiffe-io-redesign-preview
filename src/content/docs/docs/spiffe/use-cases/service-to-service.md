---
title: Service-to-service mTLS
description: Use X.509-SVIDs for mutual TLS between workloads without manually distributing service certificates.
sidebar:
  label: Service mTLS
  order: 60
---

Service-to-service authentication is the classic SPIFFE pattern. Each workload receives an X.509-SVID and uses it to establish mutual TLS with another workload, either directly or through a proxy.

## Pattern

1. Caller and callee each obtain X.509-SVIDs.
2. The connection uses mutual TLS.
3. Each side verifies the other side's certificate chain and SPIFFE ID.
4. Authorization is expressed over SPIFFE IDs.

## Why use it

- No hand-managed service certificates.
- No shared secret between services.
- Identity survives movement across nodes, clusters, or deployment platforms.

## Direct or proxied

Applications can consume the Workload API directly, or proxies such as Envoy can terminate and originate mTLS on behalf of the application.
