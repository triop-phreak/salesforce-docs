---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5892de028c955988c8c748784e7410264ff816c1d0f9612cf656b37b85afa483
title: Secret Groups
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-security/asm-secret-group-concept.md
canonical_url: https://docs.mulesoft.com/anypoint-security/asm-secret-group-concept
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2ce2da497f042ffd3846ae4835267d47257ff8feb16a7779f065f687fd9315bc
description: MuleSoft Documentation Site
products:
  - Security
latest: true
---
---
product: Security
version: master
---

# Secret Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A _secret group_ is a logical grouping of secrets that enables you to manage a group of secrets as a
unit. Secrets Manager stores your secrets per secret group, per environment, and per business group.

> [!NOTE] A maximum of 25 secret groups are allowed per environment per business group. Each secret
> group can contain a maximum of 350 secrets.

User access and authorization controls are applied at the environment level. A user who has access
on a given environment can access all the secret groups that belong to that environment. Only
applications deployed to those specific business groups and environments within your organization
can access the secrets stored in each secret group.

## See Also

- [Secrets Manager](https://docs.mulesoft.com/anypoint-security/index-secrets-manager)

- [Secrets Manager Permissions](https://docs.mulesoft.com/anypoint-security/asm-permission-concept)

- [Create and Edit a Secret Group](https://docs.mulesoft.com/anypoint-security/asm-secret-group-creation-task)
