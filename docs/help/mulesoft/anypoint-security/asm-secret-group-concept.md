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

- [Secrets Manager](index-secrets-manager)

- [Secrets Manager Permissions](asm-permission-concept)

- [Create and Edit a Secret Group](asm-secret-group-creation-task)
