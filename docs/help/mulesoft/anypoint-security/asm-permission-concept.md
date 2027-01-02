---
product: Security
version: master
---

# Anypoint Platform Secrets Manager Permissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Organization administrators assign Secrets Manager permissions in Access Management. Each permission
applies to a specific Anypoint environment.

## User Permissions

Grant these permissions to control who can create secret groups, manage secrets, and connect
external vaults.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Required Permissions</th><th>Grants the Ability to</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>Grant access to secrets</p></div></div></td><td><div><div><p>Browse, read metadata and grant access to secrets in a specific environment.</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Manage secret groups</p></div></div></td><td><div><div><ul><li><p>Create, modify, delete, read, and clone secret groups in a specific environment.</p></li><li><p>Check if the user can initiate a new clone or restore operation.</p></li></ul></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Read secrets metadata</p></div></div></td><td><div><div><p>Browse and read metadata of secrets in a specific environment.</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Write secrets</p></div></div></td><td><div><div><p>Upload, create, modify secrets in a specific environment.</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>View Vault Integrations</p></div></div></td><td><div><div><p>List and view external vault integrations and their sync activity and health checks in a specific environment.</p></div></div></td><td><div><div><p>This permission applies only to the enhanced experience.</p></div></div></td></tr><tr><td><div><div><p>Manage Vault Integrations</p></div></div></td><td><div><div><p>Create, edit, delete, test, and sync external vault integrations in a specific environment. Extends the View Vault Integrations permission.</p></div></div></td><td><div><div><p>This permission applies only to the enhanced experience.</p></div></div></td></tr></tbody></table>

## See Also

- [Secrets Manager](index-secrets-manager)

- [Secret Groups](asm-secret-group-concept)
