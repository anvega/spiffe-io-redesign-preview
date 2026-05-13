---
title: Service to Postgres with X.509 identity
description: Use X.509-SVIDs to authenticate a workload to Postgres or another database through direct certificate auth or an identity-aware proxy.
sidebar:
  label: Postgres X.509
  order: 40
---

Many databases and database gateways can participate in mutual TLS. SPIFFE fits when the client certificate can be verified and the SPIFFE ID can be mapped to a database role or policy.

## Pattern

1. The workload obtains an X.509-SVID.
2. The workload connects to the database or database proxy with client TLS.
3. The target verifies the certificate chain against the trust bundle.
4. The SPIFFE ID in the URI SAN is mapped to a database user, role, or access policy.

## Why use it

- Static database passwords can be reduced or removed.
- Database access becomes auditable by workload identity.
- Rotation is handled by the SPIFFE issuer instead of by application release processes.

## Where to terminate identity

You have two common options:

- **Database-native certificate authentication** when the database can validate the client certificate and map identity appropriately.
- **Identity-aware proxy** when the database cannot consume SPIFFE IDs directly or when policy needs to be centralized.

The proxy pattern is often easier when multiple databases need a consistent policy model.
