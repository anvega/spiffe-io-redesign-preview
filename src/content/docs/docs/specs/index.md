---
title: SPIFFE specification browser
description: Navigate the canonical SPIFFE standards repository and the main specification documents.
sidebar:
  label: Specifications
---

SPIFFE is defined by a set of standards maintained in the canonical [spiffe/spiffe GitHub repository](https://github.com/spiffe/spiffe). This page is a navigation layer for the specs, not a replacement for the canonical source.

## Canonical sources

| Source | Use it for |
| --- | --- |
| [spiffe/spiffe repository](https://github.com/spiffe/spiffe) | Project-level standards, governance, community material, schemas, and protobufs. |
| [standards directory](https://github.com/spiffe/spiffe/tree/main/standards) | The canonical specification documents. |
| [workloadapi.proto](https://github.com/spiffe/spiffe/blob/main/standards/workloadapi.proto) | The Workload API protobuf definition. |
| [JWT-SVID.schema](https://github.com/spiffe/spiffe/blob/main/standards/JWT-SVID.schema) | The JWT-SVID schema. |

## Core documents

| Specification | What it defines |
| --- | --- |
| [Secure Production Identity Framework for Everyone](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE.md) | The top-level SPIFFE standard and system model. |
| [SPIFFE ID](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE-ID.md) | The URI format used to identify workloads. |
| [X.509-SVID](https://github.com/spiffe/spiffe/blob/main/standards/X509-SVID.md) | How SPIFFE identities are represented in X.509 certificates. |
| [JWT-SVID](https://github.com/spiffe/spiffe/blob/main/standards/JWT-SVID.md) | How SPIFFE identities are represented in JWTs. |
| [Trust Domain and Bundle](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Trust_Domain_and_Bundle.md) | Trust domain naming, trust bundles, and verification material. |
| [Workload Endpoint](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Workload_Endpoint.md) | How workloads discover and connect to the local identity endpoint. |
| [Workload API](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Workload_API.md) | The API workloads use to retrieve SVIDs and trust bundles. |
| [SPIFFE Federation](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE_Federation.md) | How independent trust domains exchange trust bundles. |

## Site documentation that explains the specs

Start with these friendlier pages before jumping into the standard text:

- [SPIFFE overview](/docs/spiffe/overview/)
- [SPIFFE concepts](/docs/spiffe/concepts/)
- [Use-case patterns](/docs/spiffe/use-cases/)
- [SPIRE concepts](/docs/spire/concepts/)

## How to use this page

Use the overview and concept docs for orientation, then use the canonical GitHub links when you need normative language, schemas, or protocol details.
