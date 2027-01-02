---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 077de8277db43f0d6dc14b418a40a025d0960981c18ce6be182ff12bc7c36368
title: CloudHub 2.0 Resources
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mulesoft-terraform-provider/cloudhub2-resources.md
canonical_url: https://docs.mulesoft.com/mulesoft-terraform-provider/cloudhub2-resources
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 89e6b5df9710662c18beb09ecee792a797fefa136f204d25572d74e6f53f2dcb
description: MuleSoft Documentation Site
products:
  - MuleSoft Terraform Provider
latest: true
---
---
product: MuleSoft Terraform Provider
---

# CloudHub 2.0 Resources

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use CloudHub 2.0 resources to manage private spaces, network configuration, TLS contexts, VPN
connections, transit gateway connections, and related infrastructure components.

These resources help you provision and manage CloudHub 2.0 infrastructure declaratively with
Terraform.

## anypoint\_private\_space\_config

Use the `anypoint_private_space_config` resource to manage a CloudHub 2.0 private space together
with its network configuration and firewall rules as a single composite resource.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

#### Minimal (space only, no network)

```hcl
resource "anypoint_private_space_config" "example" {
  name = "my-private-space"
}
```

#### Basic (space + network)

```hcl
resource "anypoint_private_space_config" "example" {
  name            = "my-private-space"
  organization_id = var.organization_id
  enable_egress   = true

  network {
    region     = "us-east-1"
    cidr_block = "10.0.0.0/22"
  }
}
```

#### Full (space + network + firewall rules)

```hcl
resource "anypoint_private_space_config" "example" {
  name            = "my-private-space"
  organization_id = var.organization_id
  enable_egress   = true
  enable_iam_role = false

  network {
    region         = "us-east-1"
    cidr_block     = "10.0.0.0/22"
    reserved_cidrs = ["10.0.3.0/24"]
  }

  firewall_rules = [
    {
      cidr_block = "0.0.0.0/0"
      protocol   = "tcp"
      from_port  = 30500
      to_port    = 32500
      type       = "inbound"
    },
    {
      cidr_block = "0.0.0.0/0"
      protocol   = "tcp"
      from_port  = 0
      to_port    = 65535
      type       = "outbound"
    },
  ]
}

output "private_space_id" {
  value = anypoint_private_space_config.example.id
}

output "network_dns_target" {
  value = anypoint_private_space_config.example.network.dns_target
}

output "inbound_static_ips" {
  value = anypoint_private_space_config.example.network.inbound_static_ips
}
```

### Required Arguments

- `name` - The name of the private space.

### Optional Arguments

- `organization_id` - Organization ID where the private space will be created. Defaults to the
  provider organization.

- `enable_egress` - Whether to enable egress for the private space. Defaults to `false`.

- `enable_iam_role` - Whether to enable IAM role for the private space. Defaults to `false`.

- `firewall_rules` - (List of Object) Firewall rules for the private space. Omit to use
  platform-managed default rules.

  - `cidr_block` - (Required) The CIDR block for the firewall rule.

  - `protocol` - (Required) The protocol (`tcp`, `udp`, `icmp`).

  - `from_port` - (Required) The starting port.

  - `to_port` - (Required) The ending port.

  - `type` - (Required) The rule direction (`inbound` or `outbound`).

- `network` - (Block) Network configuration for the private space. Omit to create the space without
  a network.

  - `region` - The AWS region for the private network. Forces replacement if changed.

  - `cidr_block` - The CIDR block for the private network. Forces replacement if changed.

  - `reserved_cidrs` - (List of String) Reserved CIDR blocks for the private network.

### Read-Only Attributes

- `id` - The unique identifier for the private space.

- `status` - The current status of the private space (for example, `Running`, `Provisioning`).

- `root_organization_id` - The root organization ID of the private space.

- `mule_app_deployment_count` - The number of Mule apps currently deployed in the private space.

- `days_left_for_relaxed_quota` - The number of days left for the relaxed deployment quota.

- `vpc_migration_in_progress` - Whether a VPC migration is currently in progress.

- `managed_firewall_rules` - (List of String) Platform-managed firewall rule identifiers.

- `global_space_status` - (Map of String) Per-region global space status details.

Within the `network` block:

- `inbound_static_ips` - (List of String) Inbound static IPs assigned to the private network.

- `inbound_internal_static_ips` - (List of String) Inbound internal static IPs assigned to the
  private network.

- `outbound_static_ips` - (List of String) Outbound static IPs assigned to the private network.

- `dns_target` - The DNS target hostname for the private network.

### Import

An existing private space configuration can be imported using its private space ID (UUID). Use the
simple ID for root-org private spaces, or `<org_id>/<private_space_id>` for Business Groups.

After import, run `terraform plan` to verify the state matches the actual configuration. The
imported state captures all network and firewall settings from the platform.

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org:

```hcl
import {
  to = anypoint_private_space_config.imported
  id = "<private_space_id>"
}

resource "anypoint_private_space_config" "imported" {
  name = "<private_space_name>"
}
```

Sub-org (Business Group):

```hcl
import {
  to = anypoint_private_space_config.imported
  id = "<org_id>/<private_space_id>"
}

resource "anypoint_private_space_config" "imported" {
  name            = "<private_space_name>"
  organization_id = "<org_id>"
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_private_space_config.imported <private_space_id>

# Sub-org:
terraform import anypoint_private_space_config.imported <org_id>/<private_space_id>
```

## anypoint\_private\_space\_association

Use the `anypoint_private_space_association` resource to create and manage associations between a
CloudHub 2.0 private space and environments.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

```hcl
resource "anypoint_private_space_association" "example" {
  private_space_id = var.private_space_id

  associations = [
    {
      organization_id = "080f1918-0096-4cac-85b5-b1cd9cdf9260"
      environment     = "all"
    }
  ]
}
```

### Required Arguments

- `private_space_id` - The ID of the private space.

### Optional Arguments

- `organization_id` - Organization ID. If not provided, the organization ID is inferred from the
  connected app credentials.

- `associations` - (Block List) List of associations to create between the private space and
  environments. When omitted, the provider reads the existing associations from the API and
  populates this field automatically..

### Read-Only Attributes

- `id` - The unique identifier for the Private Space Association resource.

- `created_associations` - (Block List) List of associations read from the Anypoint Platform API
  after apply or import..

### Nested Schema for associations

- `organization_id` - (Required) The organization ID for the association.

- `environment` - (Required) The environment for the association. Valid values: an environment UUID,
  `all`, `production`, or `sandbox`.

### Nested Schema for created\_associations

- `id` - The ID of the created association.

- `organization_id` - The organization ID of the association.

- `environment` - The environment of the association.

### Import

An existing private space association can be imported using the private space ID, or a composite
`<org_id>/<private_space_id>` when the private space belongs to a Business Group (sub-org).

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org (simple ID):

```hcl
import {
  to = anypoint_private_space_association.imported
  id = "<private_space_id>"
}

resource "anypoint_private_space_association" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<organization_id>"
}
```

Sub-org (composite ID):

```hcl
import {
  to = anypoint_private_space_association.imported
  id = "<org_id>/<private_space_id>"
}

resource "anypoint_private_space_association" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<org_id>"
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_private_space_association.imported <private_space_id>

# Sub-org:
terraform import anypoint_private_space_association.imported <org_id>/<private_space_id>
```

## anypoint\_private\_space\_upgrade

Use the `anypoint_private_space_upgrade` resource to schedule an upgrade for a CloudHub 2.0 private
space. Deleting this resource cancels the scheduled upgrade.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

```hcl
resource "anypoint_private_space_upgrade" "example" {
  private_space_id = var.private_space_id
  organization_id  = var.organization_id
  date             = "2025-09-12"
  opt_in           = true
}
```

### Required Arguments

- `private_space_id` - The ID of the private space to upgrade.

- `date` - The date when the upgrade should be scheduled (format: `YYYY-MM-DD`).

- `opt_in` - Whether to opt in to the upgrade.

### Optional Arguments

- `organization_id` - Organization ID where the private space is located. If not provided, the
  organization ID is inferred from the connected app credentials.

### Read-Only Attributes

- `id` - The unique identifier for the upgrade operation.

- `scheduled_update_time` - The scheduled update time returned by the API.

- `status` - The status of the upgrade operation.

### Import

An existing scheduled upgrade can be imported using a composite ID. Use the 3-part form for root-org
private spaces and the 4-part form when the private space belongs to a Business Group (sub-org).

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org (3-part ID):

```hcl
import {
  to = anypoint_private_space_upgrade.imported
  id = "<private_space_id>:<date>:<opt_in>"
}

resource "anypoint_private_space_upgrade" "imported" {
  private_space_id = "<private_space_id>"
  date             = "<date>"
  opt_in           = true
}
```

Sub-org (4-part ID):

```hcl
import {
  to = anypoint_private_space_upgrade.imported
  id = "<org_id>:<private_space_id>:<date>:<opt_in>"
}

resource "anypoint_private_space_upgrade" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<org_id>"
  date             = "<date>"
  opt_in           = true
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_private_space_upgrade.imported <private_space_id>:<date>:<opt_in>

# Sub-org:
terraform import anypoint_private_space_upgrade.imported <org_id>:<private_space_id>:<date>:<opt_in>
```

## anypoint\_privatespace\_advanced\_config

Use the `anypoint_privatespace_advanced_config` resource to manage advanced configuration for an
Anypoint Private Space, including ingress settings and IAM role configuration.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

```hcl
resource "anypoint_privatespace_advanced_config" "example" {
  private_space_id = var.private_space_id

  ingress_configuration = {
    read_response_timeout = "600"
    protocol              = "https-redirect"

    logs = {
      port_log_level = "INFO"
      filters        = []
    }

    deployment = {
      status              = "APPLIED"
      last_seen_timestamp = 1753719215000
    }
  }

  enable_iam_role = true
}
```

### Required Arguments

- `private_space_id` - The ID of the private space to configure.

### Optional Arguments

- `organization_id` - Organization ID where the private space is located. If not provided, the
  organization ID is inferred from the connected app credentials.

- `ingress_configuration` - (Block) Ingress configuration for the private space..

- `enable_iam_role` - Whether to enable IAM role for the private space. Defaults to `false`.

### Read-Only Attributes

- `id` - The unique identifier of the advanced configuration.

### Nested Schema for ingress\_configuration

- `read_response_timeout` - Read response timeout in seconds. Defaults to `"300"`.

- `protocol` - Protocol for ingress configuration. Defaults to `"https-redirect"`.

- `logs` - (Block) Logs configuration for ingress..

- `deployment` - (Block) Deployment configuration for ingress..

### Nested Schema for ingress\_configuration.logs

- `port_log_level` - Port log level. Defaults to `"ERROR"`.

- `filters` - (Block List) List of log filters. Defaults to `[]`.

  - `ip` - (Required) IP address for the filter.

  - `level` - (Required) Log level for the filter.

### Nested Schema for ingress\_configuration.deployment

- `status` - Deployment status. Defaults to `"APPLIED"`.

- `last_seen_timestamp` - Last seen timestamp.

### Import

An existing private space advanced configuration can be imported using its private space ID (UUID).
Use the simple ID for root-org private spaces, or `<org_id>/<private_space_id>` for Business Groups.

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org:

```hcl
import {
  to = anypoint_privatespace_advanced_config.imported
  id = "<private_space_id>"
}

resource "anypoint_privatespace_advanced_config" "imported" {
  private_space_id = "<private_space_id>"
}
```

Sub-org (Business Group):

```hcl
import {
  to = anypoint_privatespace_advanced_config.imported
  id = "<org_id>/<private_space_id>"
}

resource "anypoint_privatespace_advanced_config" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<org_id>"
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_privatespace_advanced_config.imported <private_space_id>

# Sub-org:
terraform import anypoint_privatespace_advanced_config.imported <org_id>/<private_space_id>
```

## anypoint\_tls\_context

Use the `anypoint_tls_context` resource to manage a CloudHub 2.0 TLS context with support for both
PEM and JKS keystores.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

#### PEM keystore

```hcl
resource "anypoint_tls_context" "pem_example" {
  private_space_id     = "your-private-space-id"
  name                 = "example-pem-tls-context"
  keystore_type        = "PEM"

  certificate          = file("cert.pem")
  key                  = file("key.pem")
  key_filename         = "key.pem"
  certificate_filename = "cert.pem"

  ciphers = {
    aes128_gcm_sha256             = true
    aes128_sha256                 = false
    aes256_gcm_sha384             = false
    aes256_sha256                 = false
    dhe_rsa_aes128_sha256         = false
    dhe_rsa_aes256_gcm_sha384     = false
    dhe_rsa_aes256_sha256         = false
    ecdhe_ecdsa_aes128_gcm_sha256 = true
    ecdhe_ecdsa_aes256_gcm_sha384 = true
    ecdhe_rsa_aes128_gcm_sha256   = true
    ecdhe_rsa_aes256_gcm_sha384   = true
    ecdhe_ecdsa_chacha20_poly1305 = false
    ecdhe_rsa_chacha20_poly1305   = false
    dhe_rsa_chacha20_poly1305     = false
    tls_aes256_gcm_sha384         = true
    tls_chacha20_poly1305_sha256  = true
    tls_aes128_gcm_sha256         = true
  }
}
```

#### JKS keystore

```hcl
resource "anypoint_tls_context" "jks_example" {
  private_space_id  = "your-private-space-id"
  name              = "example-jks-tls-context"
  keystore_type     = "JKS"

  keystore_base64   = var.jks_keystore_base64
  store_passphrase  = var.jks_store_passphrase
  key_passphrase    = var.jks_key_passphrase
  alias             = "my-alias"
  keystore_filename = "keystore.jks"

  ciphers = {
    aes128_gcm_sha256             = false
    aes128_sha256                 = false
    aes256_gcm_sha384             = true
    aes256_sha256                 = false
    dhe_rsa_aes128_sha256         = false
    dhe_rsa_aes256_gcm_sha384     = false
    dhe_rsa_aes256_sha256         = false
    ecdhe_ecdsa_aes128_gcm_sha256 = false
    ecdhe_ecdsa_aes256_gcm_sha384 = true
    ecdhe_rsa_aes128_gcm_sha256   = false
    ecdhe_rsa_aes256_gcm_sha384   = true
    ecdhe_ecdsa_chacha20_poly1305 = false
    ecdhe_rsa_chacha20_poly1305   = false
    dhe_rsa_chacha20_poly1305     = false
    tls_aes256_gcm_sha384         = true
    tls_chacha20_poly1305_sha256  = false
    tls_aes128_gcm_sha256         = false
  }
}
```

### Required Arguments

- `private_space_id` - The ID of the private space this TLS context belongs to.

- `name` - The name of the TLS context.

- `ciphers` - (Block) Cipher configuration for the TLS context..

### Optional Arguments

- `organization_id` - Organization ID where the private space is located. If not provided, the
  organization ID is inferred from the connected app credentials.

- `keystore_type` - The type of keystore: `PEM` or `JKS`. Required when creating a new TLS context.
  Populated automatically on import from the API response.

- `certificate` - _(Sensitive)_ PEM certificate content. Required for PEM keystore.

- `key` - _(Sensitive)_ PEM private key content. Required for PEM keystore.

- `key_filename` - Filename for the private key (PEM keystore).

- `certificate_filename` - Filename for the certificate (PEM keystore).

- `keystore_base64` - _(Sensitive)_ Base64-encoded JKS keystore content. Required for JKS keystore.

- `store_passphrase` - _(Sensitive)_ Store passphrase for the JKS keystore. Required for JKS
  keystore.

- `alias` - Alias for the JKS keystore. Required for JKS keystore.

- `keystore_filename` - Filename for the JKS keystore. Required for JKS keystore.

- `key_passphrase` - _(Sensitive)_ Passphrase for the private key.

### Read-Only Attributes

- `id` - The unique identifier for the TLS context.

- `type` - The type of TLS context.

- `trust_store` - (Block) Trust store information..

- `key_store` - (Block) Key store information..

### Nested Schema for ciphers

- `aes128_gcm_sha256` - Enable AES128-GCM-SHA256. Defaults to `false`.

- `aes128_sha256` - Enable AES128-SHA256. Defaults to `false`.

- `aes256_gcm_sha384` - Enable AES256-GCM-SHA384. Defaults to `false`.

- `aes256_sha256` - Enable AES256-SHA256. Defaults to `false`.

- `dhe_rsa_aes128_sha256` - Enable DHE-RSA-AES128-SHA256. Defaults to `false`.

- `dhe_rsa_aes256_gcm_sha384` - Enable DHE-RSA-AES256-GCM-SHA384. Defaults to `false`.

- `dhe_rsa_aes256_sha256` - Enable DHE-RSA-AES256-SHA256. Defaults to `false`.

- `ecdhe_ecdsa_aes128_gcm_sha256` - Enable ECDHE-ECDSA-AES128-GCM-SHA256. Defaults to `false`.

- `ecdhe_ecdsa_aes256_gcm_sha384` - Enable ECDHE-ECDSA-AES256-GCM-SHA384. Defaults to `false`.

- `ecdhe_rsa_aes128_gcm_sha256` - Enable ECDHE-RSA-AES128-GCM-SHA256. Defaults to `false`.

- `ecdhe_rsa_aes256_gcm_sha384` - Enable ECDHE-RSA-AES256-GCM-SHA384. Defaults to `false`.

- `ecdhe_ecdsa_chacha20_poly1305` - Enable ECDHE-ECDSA-CHACHA20-POLY1305. Defaults to `false`.

- `ecdhe_rsa_chacha20_poly1305` - Enable ECDHE-RSA-CHACHA20-POLY1305. Defaults to `false`.

- `dhe_rsa_chacha20_poly1305` - Enable DHE-RSA-CHACHA20-POLY1305. Defaults to `false`.

- `tls_aes256_gcm_sha384` - Enable TLS-AES256-GCM-SHA384. Defaults to `false`.

- `tls_chacha20_poly1305_sha256` - Enable TLS-CHACHA20-POLY1305-SHA256. Defaults to `false`.

- `tls_aes128_gcm_sha256` - Enable TLS-AES128-GCM-SHA256. Defaults to `false`.

### Nested Schema for trust\_store

- `filename` - Trust store filename.

- `expiration_date` - Trust store expiration date.

- `type` - Trust store type.

### Nested Schema for key\_store

- `filename` - Key store filename.

- `type` - Key store type.

- `cn` - Common name from the certificate.

- `san` - (List of String) Subject alternative names.

- `expiration_date` - Key store expiration date.

### Import

An existing TLS context can be imported using a composite ID. Use the 2-part form for root-org
private spaces and the 3-part form for Business Groups.

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org (2-part ID):

```hcl
import {
  to = anypoint_tls_context.imported
  id = "<private_space_id>:<tls_context_id>"
}

resource "anypoint_tls_context" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<organization_id>"
  name             = "<tls_context_name>"
  # keystore_type is populated automatically from the API response on import
}
```

Sub-org (3-part ID):

```hcl
import {
  to = anypoint_tls_context.imported
  id = "<org_id>:<private_space_id>:<tls_context_id>"
}

resource "anypoint_tls_context" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<org_id>"
  name             = "<tls_context_name>"
  keystore_type    = "PEM"
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_tls_context.imported <private_space_id>:<tls_context_id>

# Sub-org:
terraform import anypoint_tls_context.imported <org_id>:<private_space_id>:<tls_context_id>
```

## anypoint\_vpn\_connection

Use the `anypoint_vpn_connection` resource to create a VPN connection in a CloudHub 2.0 private
space.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

### Example Usage

```hcl
resource "anypoint_vpn_connection" "example" {
  private_space_id = anypoint_private_space.example.id
  name             = "my-vpn-connection"

  vpns = [
    {
      local_asn         = "64512"
      remote_asn        = "65534"
      remote_ip_address = "203.0.113.1"
      static_routes     = []

      vpn_tunnels = [
        {
          psk            = "my-pre-shared-key-1"
          ptp_cidr       = "169.254.10.0/30"
          startup_action = "start"
        }
      ]
    }
  ]
}
```

### Required Arguments

- `private_space_id` - The ID of the private space.

- `name` - The name of the VPN connection.

- `vpns` - (Block List) List of VPN configurations..

### Optional Arguments

- `organization_id` - Organization ID where the private space is located. If not provided, the
  organization ID is inferred from the connected app credentials.

### Read-Only Attributes

- `id` - The unique identifier for the VPN connection.

### Nested Schema for vpns

- `local_asn` - (Required) Local ASN for the VPN.

- `remote_asn` - (Required) Remote ASN for the VPN.

- `remote_ip_address` - (Required) Remote IP address for the VPN.

- `vpn_tunnels` - (Required, Block List) List of VPN tunnel configurations..

- `name` - The name of the VPN.

- `static_routes` - (List of String) List of static routes.

- `connection_name` - The connection name of the VPN. _(Read-Only)_

- `vpn_connection_status` - The status of the VPN connection. _(Read-Only)_

- `vpn_id` - The ID of the VPN. _(Read-Only)_

- `connection_id` - The connection ID of the VPN. _(Read-Only)_

### Nested Schema for vpns.vpn\_tunnels

- `psk` - (Required) Pre-shared key for the VPN tunnel.

- `startup_action` - (Required) Startup action for the VPN tunnel.

- `ptp_cidr` - Point-to-point CIDR for the VPN tunnel.

- `is_logs_enabled` - Whether logs are enabled for the VPN tunnel. _(Read-Only)_

### Import

An existing VPN connection can be imported using a composite ID. Use the 2-part form for root-org
private spaces and the 3-part form for Business Groups.

#### Using an import block (Terraform ≥ 1.5 — recommended)

Root org (2-part ID):

```hcl
import {
  to = anypoint_vpn_connection.imported
  id = "<private_space_id>/<connection_id>"
}

resource "anypoint_vpn_connection" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<organization_id>"
  name             = "<connection_name>"
  vpns             = []
}
```

Sub-org (3-part ID):

```hcl
import {
  to = anypoint_vpn_connection.imported
  id = "<org_id>/<private_space_id>/<connection_id>"
}

resource "anypoint_vpn_connection" "imported" {
  private_space_id = "<private_space_id>"
  organization_id  = "<org_id>"
  name             = "<connection_name>"
  vpns             = []
}
```

After adding the import block, run:

```shell
# Let Terraform generate the full resource configuration automatically:
terraform plan -generate-config-out=generated.tf

# Or apply the import directly if you have an existing resource block:
terraform apply
```

#### Using the CLI (deprecated, Terraform < 1.5)

```shell
# Root org:
terraform import anypoint_vpn_connection.imported <private_space_id>/<connection_id>

# Sub-org:
terraform import anypoint_vpn_connection.imported <org_id>/<private_space_id>/<connection_id>
```

## anypoint\_transit\_gateway\_connection

Use the `anypoint_transit_gateway_connection` resource to manage a Transit Gateway connection
(attachment) in a CloudHub 2.0 private space. This resource links a private space to an existing AWS
Transit Gateway shared to MuleSoft via AWS RAM, enabling private network connectivity between
CloudHub 2.0 and your enterprise on-premises networks or AWS landing zones.

> [!NOTE] **Connected App:** This resource requires a **standard connected app** (client
> credentials). An admin connected app isn’t needed. The connected app must have relevant scopes.

> [!NOTE] **Prerequisites:** The private space must have its network provisioned before you create a
> transit gateway connection. The AWS Transit Gateway must be shared to MuleSoft’s internal AWS
> account via AWS RAM before you apply. Route CIDRs must not overlap the private space CIDR. Use the
> `anypoint_private_spaces` data source to discover `private_space_id`.

> [!NOTE] **Status lifecycle:** After creation the connection status transitions from `Pending` to
> `Available`. The routes are managed inline — updating `routes` replaces the full route set in
> place.

### Example Usage

```hcl
data "anypoint_private_spaces" "all" {
  organization_id = var.organization_id
}

resource "anypoint_transit_gateway_connection" "main" {
  organization_id        = var.organization_id
  private_space_id       = var.private_space_id
  name                   = "my-tgw-connection"
  resource_share_id      = "e8e330a8-4f8c-452b-afd0-7810c41287f1"
  resource_share_account = "055970264539"
  routes                 = ["192.168.1.0/24", "172.16.0.0/12"]

  lifecycle {
    create_before_destroy = true
  }
}

output "transit_gateway_status" {
  value = anypoint_transit_gateway_connection.main.status
}

output "aws_transit_gateway_id" {
  value = anypoint_transit_gateway_connection.main.aws_transit_gateway_id
}
```

### Required Arguments

- `organization_id` - The organization ID.

- `private_space_id` - The ID of the private space where the transit gateway is attached.

- `name` - The name of the transit gateway attachment.

- `resource_share_id` - The AWS RAM resource share ID (UUID, for example,
  `e8e330a8-4f8c-452b-afd0-7810c41287f1`).

- `resource_share_account` - The AWS account ID that owns the Transit Gateway.

- `routes` - (List of String) CIDR routes. Updating this list replaces the full route set. An empty
  list (`[]`) is valid for import of a detached connection.

### Read-Only Attributes

- `id` - The unique identifier of the attachment.

- `status` - The current status of the connection (for example, `Pending`, `Available`).

- `aws_transit_gateway_id` - The AWS TGW ID (for example, `tgw-0af6a0a1b5ae060b1`) discovered by the
  platform from the resource share. Populated after creation.

- `aws_console_url` - The AWS console URL for the transit gateway attachment. Use this to review or
  accept the attachment in the AWS Console.

### Import a Transit Gateway Connection

An existing transit gateway connection can be imported using a composite ID.

#### Using an Import Block (Terraform ≥ 1.5 — Recommended)

```hcl
import {
  to = anypoint_transit_gateway_connection.imported
  id = "<organization_id>/<private_space_id>/<transit_gateway_id>"
}

resource "anypoint_transit_gateway_connection" "imported" {
  organization_id        = "<organization_id>"
  private_space_id       = "<private_space_id>"
  name                   = "<connection_name>"
  resource_share_id      = "<resource_share_id>"
  resource_share_account = "<aws_account_id>"
  routes                 = []
}
```

#### Using the CLI (Deprecated, Terraform < 1.5)

```shell
terraform import anypoint_transit_gateway_connection.imported <organization_id>/<private_space_id>/<transit_gateway_id>
```

## anypoint\_transit\_gateway\_connection Data Source

Use the `anypoint_transit_gateway_connection` data source to read the details of a single Transit
Gateway connection by ID.

### Example Usage

```hcl
data "anypoint_transit_gateway_connection" "one" {
  organization_id  = var.organization_id
  private_space_id = var.private_space_id
  id               = "tgw-0af6a0a1b5ae060b1"
}

output "connection_region" {
  value = data.anypoint_transit_gateway_connection.one.region
}
```

### Required Arguments

- `id` - The transit gateway connection ID.

- `organization_id` - The organization ID.

- `private_space_id` - The ID of the private space.

### Read-Only Attributes

- `name` - The name of the connection.

- `aws_transit_gateway_id` - The AWS TGW ID (for example, `tgw-0af6a0a1b5ae060b1`).

- `aws_console_url` - The AWS console URL for the transit gateway attachment.

- `resource_share_id` - The AWS RAM resource share ID.

- `resource_share_account` - The AWS account ID that owns the Transit Gateway.

- `region` - The AWS region of the connection.

- `status` - The current status of the connection (for example, `Pending`, `Available`).

- `attachment` - The current attachment status.

- `routes` - (List of String) The configured CIDR routes.

## anypoint\_transit\_gateway\_connections Data Source

Use the `anypoint_transit_gateway_connections` data source to list all transit gateway connections
in a CloudHub 2.0 private space.

### Example Usage

```hcl
data "anypoint_transit_gateway_connections" "all" {
  organization_id  = var.organization_id
  private_space_id = var.private_space_id
}

output "transit_gateway_connection_names" {
  value = [for tgw in data.anypoint_transit_gateway_connections.all.transit_gateway_connections : tgw.name]
}
```

### Required Arguments

- `organization_id` - The organization ID.

- `private_space_id` - The ID of the private space.

### Read-Only Attributes

- `transit_gateway_connections` - (List of Object) The list of transit gateway connections. See
  [Nested Schema for transit\_gateway\_connections](#nested-schema-for-transit-gateway-connections).

### Nested Schema for transit\_gateway\_connections

- `id` - The connection ID.

- `name` - The name of the connection.

- `status` - The current status of the connection.

- `routes` - (List of Object) The configured routes.

  - `cidr` - The CIDR block of the route.

## anypoint\_private\_spaces Data Source

Use the `anypoint_private_spaces` data source to list all private spaces in an org. Use it to
discover `private_space_id` for use in `anypoint_transit_gateway_connection`,
`anypoint_vpn_connection`, and other resources.

### Example Usage

```hcl
data "anypoint_private_spaces" "all" {
  organization_id = var.organization_id
}

output "private_space_ids_by_name" {
  value = { for ps in data.anypoint_private_spaces.all.private_spaces : ps.name => ps.id }
}
```

### Required Arguments

- `organization_id` - The organization ID.

### Read-Only Attributes

- `private_spaces` - (List of Object) The list of private spaces. See
  [Nested Schema for private\_spaces](#nested-schema-for-private-spaces).

### Nested Schema for private\_spaces

- `id` - The private space ID. Use this value as `private_space_id` in other resources.

- `name` - The name of the private space.

- `status` - The current status of the private space.

- `status_message` - A descriptive status message.

- `region` - The AWS region of the private space.

- `organization_id` - The organization ID that owns this private space.

- `root_organization_id` - The root organization ID. Private spaces can be owned by a sub-org; this
  field identifies the top-level org.
