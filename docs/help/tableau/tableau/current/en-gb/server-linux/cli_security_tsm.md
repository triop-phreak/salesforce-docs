---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71e2d2ecc19fb9c25a5020ecbfbb6382f29894071a29573d6428b75fe91f00ac
title: tsm security
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72400a0e6e66f8c13718322b94904fc3ab6e6622e4d1a17616ab048706c3b163
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[Skip to main content](#main-content)

# tsm security

Use the `tsm security` commands to configure Tableau Server support for external (gateway) SSL or repository (Postgres) SSL. Repository SSL configuration includes the option to enable SSL over direct connections from Tableau clients – including Tableau Desktop, Tableau Mobile, and web browsers – to the repository.

- [tsm security authorise-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security kms
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security maestro-rserve-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- As of the 2020.2 release, to configure Rserve and TabPy analytics extensions, use the Tableau Server admin pages. See [Configure Connections with Analytics Extensions](https://help.tableau.com/current/server-linux/en-gb/config_r_tabpy.htm).

## Prerequisites

Before you configure SSL, you must acquire certificates, and then copy them to the computer that runs the Tableau Server gateway process. Additional preparation is required for enabling direct connections from clients. To learn more, see the following articles:

[Configure SSL for External HTTP Traffic to and from Tableau Server](https://help.tableau.com/current/server-linux/en-gb/ssl_config.htm)

[Configure SSL for Internal Postgres Communication](https://help.tableau.com/current/server-linux/en-gb/ssl_config_postgres.htm)

 For information about mutual (two-way) SSL, see [Configure Mutual SSL Authentication](https://help.tableau.com/current/server-linux/en-gb/ssl_config_mutual.htm) and [tsm authentication mutual-ssl commands](https://help.tableau.com/current/server-linux/en-gb/cli_authentication_tsm.htm#TSMMutualSSL).

## tsm security authorise-credential-migration

Authorises a Tableau user to migrate embedded credentials from a Tableau Server installation to a Tableau Cloud site using Content Migration Tool. Both Tableau Server and Tableau Cloud must have an Advanced Management licence to migrate content. For more information, see [Migrate Workbooks and Data Sources with Embedded Credentials](https://help.tableau.com/current/server-linux/en-gb/cmt-migration_embedded_credentials.htm).

You can cancel authorization using the [`tsm security cancel-credential-migrations`](#cancel-credential-migrations) command.

### Synopsis

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### Options

\--source-site-url-namespace

Required. Site ID of the Tableau Server site. The site ID is used in the URL to uniquely identify the site.

For example, a site named West Coast Sales might have a site ID of west-coast-sales.

\--destination-site-url-namespace

Required. Site ID of the Tableau Cloud site. The site ID is used in the URL to uniquely identify the site.

\--destination-server-url

Required. URL of the pod that your Tableau Cloud site is deployed to. The URL you specify must include a trailing slash (`/`).

Your pod is shown in the first portion of the site URL after signing in to Tableau Cloud. For example, `https://10az.online.tableau.com/` is the United States - West (10AZ) pod. For more information about pods, see the [Salesforce Trust](https://status.salesforce.com/products/tableau) page.

\--authorised-migration-runner

Required. Username of the Tableau Server user authorised to migrate embedded credentials.

\--destination-public-encryption-key

Required. Specify the public key generated on the Tableau Cloud site.

\--expiration-time-in-days

Optional. Number of days before authorisation expires. Default value is 7 days.

**Version:** Retired in version 2023.1. Beginning in 2023.1.0, this option is no longer valid and will generate an error if used. The expiry value is hard-coded as seven days.

### Example

The following example authorizes user “admin” to migrate workbooks and published data sources with embedded credentials from Tableau Server site “ExampleA” to Tableau Cloud site “ExampleB”. The authorisation will expire in 9 days.

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

Cancels granted authorisations for migrating embedded credentials using Content Migration Tool. For more information, see Migrating Workbooks and Data Sources with Embedded Credentials.

### Synopsis

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### Options

\--source-site-url-namespace

Required. Site ID of the Tableau Server site. The site ID is used in the URL to uniquely identify the site.

For example, a site named West Coast Sales might have a site ID of west-coast-sales.

## tsm security coordination-service-internal-cert list

**Version:** Added in version 2026.3.0.

List the configured Coordination Service (ZooKeeper) certificate.

### Synopsis

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**Version:** Added in version 2026.3.0.

Revert the Coordination Service (ZooKeeper) to a TSM-generated, self-signed certificate. As with setting the certificate, this initiates a cluster-wide rolling rotation.

### Synopsis

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**Version:** Added in version 2026.3.0.

Set a custom mTLS certificate for the Coordination Service (ZooKeeper). Because the Coordination Service uses a separate ZooKeeper namespace and a three-phase rotation, it is configured with its own command rather than with `[tsm security internal-cert set](#internal-cert-set)`.

Setting this certificate triggers a cluster-wide, three-phase (dual-trust) rolling rotation that takes approximately 10 to 15 minutes.

**Caution**: Because of a circular dependency, a failed Coordination Service rotation can be difficult to recover, and the dedicated recovery path involves downtime. Because of the high stakes of this rollout, we recommend that you validate this service certificate’s compatibility in a non-production environment first. For recovery steps, see [Configuring Internal Custom Certificates for Tableau Server](https://help.tableau.com/current/server-linux/en-gb/internal-certs-server.htm#recover-coordination-service-cert).

### Synopsis

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### Options

\--server-cert <file.crt>

Required. Specify the path to a valid PEM-encoded X.509 server certificate file.

\--server-key <file.key>

Required. Specify the path to a valid RSA or ECC server private key file (PKCS#1 or PKCS#8).

\--client-cert <file.crt>

Required. Specify the path to a valid PEM-encoded X.509 client certificate file.

\--client-key <file.key>

Required. Specify the path to a valid RSA or ECC client private key file (PKCS#1 or PKCS#8).

\--server-chain <file.crt>

Optional. Specify the path to the server certificate chain file.

\--client-chain <file.crt>

Optional. Specify the path to the client certificate chain file.

\--server-passphrase <passphrase>

Optional. The passphrase for an encrypted server private key file.

\--client-passphrase <passphrase>

Optional. The passphrase for an encrypted client private key file.

## tsm security custom-cert add

This command is specific to connections between an SMTP server and Tableau Server.

Adds a custom CA certificate to Tableau Server. This certificate is optionally used to establish trust for TLS communication between an SMTP server and Tableau Server.

If a custom certificate already exists, this command will fail. You can remove the existing custom certificate using the `tsm security custom-cert delete` command.

Note: The certificate that you add with this command may be used by other Tableau Server services for TLS connections.

As part of your disaster recovery plan, we recommend keeping a backup of the certificate file in a safe location off of the Tableau Server. The certificate file that you add to Tableau Server will be stored and distributed to other nodes by the Client File Service. However, the file is not stored in a recoverable format. See [Tableau Server Client File Service](https://help.tableau.com/current/server-linux/en-gb/server_process_cfs.htm).

### Synopsis

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### Options

\-c, --cert-file <file.crt>

Required. Specify the name of a certificate file in valid PEM or DER format.

## tsm security custom-cert delete

This command is specific to connections between an SMTP server and Tableau Server.

Removes the server’s existing custom certificate. Doing this allows you to add a new custom certificate.

### Synopsis

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

This command is specific to connections between an SMTP server and Tableau Server.

List details of custom certificate being used for connections between an SMTP server and Tableau Server.

### Synopsis

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

Add custom certificates for Index and Search Server for Tableau Server 2023.1 and newer. The SSL implementation is based on Opensearch.org TLS implementation. See [Configuring TLS certificates](https://opensearch.org/docs/latest/security/configuration/tls/) for more information.

\--admin <file.crt>

Required.

Admin certificate file. Specify the path to a valid PEM-encoded x509 certificate with the extension .crt.

\--admin-key <file.key>

Required.

Specify the path to a valid RSA or DSA private key file (PKCS#8), with the extension .key by convention.

\-- ca <file.crt>

Required.

Trusted CA file. Specify the path to a valid PEM-encoded x509 certificate with the extension .crt.

\--node <file.crt>

Required.

Node certificate file. Specify the path to a valid PEM-encoded x509 certificate with the extension .crt. This command will distribute this certificate to each node in the cluster. Use a wild card certificate to allow the full array of node Distinguished Names (DNs) in a single certificate.

\-- node-key <file.key>

Required.

Specify the path to a valid RSA or DSA private key file (PKCS#8), with the extension .key by convention.

### Synopsis

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

List details of Index and Search Server SSL custom certificate configuration.

### Synopsis

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

Disable the custom SSL certificate for connections to TSM Controller. Revert back to an automatically-managed, self-signed certificate.

### Synopsis

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

Enable the custom SSL certificate for connections to TSM Controller for Tableau Server 2023.1 and newer. If you have already enabled SSL and need to update an expired certificate, use this command.

\-cf,--cert-file <file.crt>

Required.

Specify the path to a valid PEM-encoded x509 certificate with the extension .crt. The subject name on certificate must match host name or IP address of the Tableau computer where the Administration Controller is running. By default, the Administration Controller runs on the initial node of a Tableau Server deployment.

\-kf,--key-file <file.key>

Required.

Specify the path to valid RSA or DSA private key file (PKCS#8), with the extension .key by convention. This key cannot be passphrase-protected.

\--chain-file <file.crt>

Optional.

Specify the path to a certificate chain file (.crt)

The chain file is a concatenation of all the certificates that form the certificate chain for the server certificate.

All certificates in the file must be x509 PEM-encoded and the file must have a .crt extension (not .pem).

\--skip-validation

Optional

Pass this option to skip certificate authority root verification.

### Synopsis

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

List details of TSM custom certificate configuration.

### Synopsis

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

Removes the server’s existing SSL configuration settings and stops encrypting traffic between external clients and the server.

### Synopsis

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

Enable and specify certificate and key files for SSL over external HTTP communication.

### Synopsis

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### Options

\--cert-file <file.crt>

Required. Specify the name of a valid PEM-encoded x509 certificate with the extension .crt.

\--key-file <file.key>

Required. Specify a valid RSA or DSA private key file, with the extension .key by convention.

\--chain-file <chainfile.crt>

Specify the certificate chain file (.crt)

A certificate chain file is required for Tableau Desktop on the Mac. In some cases, a certificate chain file may be required for Tableau Mobile.

Some certificate providers issue two certificates for Apache. The second certificate is a chain file, which is a concatenation of all the certificates that form the certificate chain for the server certificate.

All certificates in the file must be x509 PEM-encoded and the file must have a .crt extension (not .pem).

\--passphrase

Optional. Passphrase for the certificate file. The passphrase you enter will be encrypted while at rest.

**Note:** If you create a certificate key file with a passphrase, you cannot reuse the SSL certificate key for SAML.

\--protocols <list protocols>

Optional. List the Transport Layer Security (TLS) protocol versions you want to allow or disallow.

TLS is an improved version of SSL. Tableau Server uses TLS to authenticate and encrypt connections. Accepted values include protocol versions supported by Apache. To disallow a protocol, prepend the protocol version with a minus (-) character.

Default setting: `"all, -SSLv2, -SSLv3"`

This default explicitly does not allow clients to use SSL v2 or SSL v3 protocols to connect to Tableau Server. However, we recommend that you also disallow TLS v1 and TLS v1.1.

Before you deny a specific version of TLS, verify that the browsers from which your users connect to Tableau Server support TLS v1.2. You might need to preserve support for TLSv1.1 until browsers are updated.

If you do not need to support TLS v1 or v1.1, use the following command to allow TLS v1.2 (using the value `all`), and explicitly deny SSL v2, SSL v3, TLS v1, and TLS v1.1.

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

Displays a list of settings related to the configuration of gateway external SSL. The list includes the names of the certificate files in use, but not their location.

### Synopsis

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**Version:** Added in version 2026.3.0.

List configured internal certificates. Run the command without the `--name` option to show the available service names. Specify `--name` to show the configuration for a single service.

### Synopsis

`tsm security internal-cert list [--name <service>] [global options]`

### Options

\--name <service>

Optional. The name of a single internal service. If omitted, the command lists the available service names.

## tsm security internal-cert reset

**Version:** Added in version 2026.3.0.

Revert a single internal service to a TSM-generated, self-signed certificate. In most failure cases, running this command is enough to return the service to a clean self-signed certificate state.

This command stages a pending change. To apply it, run `tsm pending-changes apply`.

### Synopsis

`tsm security internal-cert reset --name <service> [global options]`

### Options

\--name <service>

Required. The name of the internal service to reset. To see the available service names, run `tsm security internal-cert list`.

## tsm security internal-cert reset-all

**Version:** Added in version 2026.3.0.

Revert all internal services to TSM-generated, self-signed certificates. In most failure cases, running this command is enough to return all services to a clean self-signed certificate state.

Like [`tsm security internal-cert set-all`](#internal-cert-set-all), this command runs immediately and restarts Tableau Server. You do not run a separate `tsm pending-changes apply`. Use `--ignore-prompt` to skip the restart confirmation.

### Synopsis

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### Options

\--exclude <targets>

Optional. A list of targets to exclude from the reset. Valid targets are `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` or any individual service name returned by `tsm security internal-cert list`.

\--ignore-prompt

Optional. Perform the restart (if necessary) without prompting for confirmation.

## tsm security internal-cert set

**Version:** Added in version 2026.3.0.

Set a custom certificate for a single internal service. For mTLS services, you must also supply the client certificate and key using the `--client-cert-file` and `--client-key-file` options.

This command stages a pending change. To apply it, run `tsm pending-changes apply`.

**Note**: This command uses the `--chain` option to specify the certificate chain file. The bulk [`tsm security internal-cert set-all`](#internal-cert-set-all) command uses `--chain-file` for the same purpose.

### Synopsis

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### Options

\--name <service>

Required. The name of the internal service to configure. To see the available service names, run `tsm security internal-cert list`.

\--cert-file <file.crt>

Required. Specify the path to a valid PEM-encoded X.509 server certificate file.

\--key-file <file.key>

Required. Specify the path to a valid RSA or ECC private key file (PKCS#1 or PKCS#8).

\--chain <file.crt>

Optional. Specify the path to the certificate chain file. See the [tsm security](#internal-cert-prerequisites) for chain requirements.

\--passphrase <passphrase>

Optional. The passphrase for an encrypted private key file.

\--client-cert-file <file.crt>

Required for mTLS services. Specify the path to a valid PEM-encoded X.509 client certificate file.

\--client-key-file <file.key>

Required for mTLS services. Specify the path to a valid RSA or ECC client private key file (PKCS#1 or PKCS#8).

\--client-chain <file.crt>

Optional. For mTLS services, specify the path to the client certificate chain file.

\--client-passphrase <passphrase>

Optional. For mTLS services, the passphrase for an encrypted client private key file.

### Example

The following example sets a custom certificate for the `hyper` service and then applies the pending change:

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**Version:** Added in version 2026.3.0.

Apply one certificate set across all internal services at once. This configures the 12 internal certificate types along with the three pre-existing subsystems (Repository SSL, TSM Controller SSL and OpenSearch), for a total of 15 internal certificates.

**Note**: The `set-all` command is a convenience that applies the same certificate material across services. Setting each certificate individually with [`tsm security internal-cert set`](#internal-cert-set) is stronger from a security perspective.

Unlike `tsm security internal-cert set`, this command runs immediately: it stops, reconfigures and restarts Tableau Server itself. You do not run a separate `tsm pending-changes apply`. Use `--ignore-prompt` to skip the restart confirmation.

The rollout happens in roughly three groups: business services, TSM Controller and Coordination Service. If a failure occurs partway through, the rollout stops at that point. Use [`tsm security internal-cert reset-all`](#internal-cert-reset-all) to return to a clean state, or fix the issue and reapply.

**Note**: This command uses the `--chain-file` option to specify the certificate chain file. The single-service [`tsm security internal-cert set`](#internal-cert-set) command uses `--chain` for the same purpose.

### Synopsis

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### Options

\--cert-file <file.crt>

Required. Specify the path to a valid PEM-encoded X.509 server certificate file. This certificate is mapped to the node and service certificates.

\--key-file <file.key>

Required. Specify the path to a valid RSA or ECC server private key file (PKCS#1 or PKCS#8).

\--client-cert-file <file.crt>

Required. Specify the path to a valid PEM-encoded X.509 client certificate file. This certificate is mapped to the ActiveMQ client and OpenSearch admin.

\--client-key-file <file.key>

Required. Specify the path to a valid RSA or ECC client private key file (PKCS#1 or PKCS#8).

\--chain-file <file.crt>

Optional. Specify the path to the certificate chain file. This chain is mapped to the OpenSearch CA. See the [tsm security](#internal-cert-prerequisites) for chain requirements.

\--passphrase <passphrase>

Optional. The passphrase for an encrypted server private key file.

\--client-passphrase <passphrase>

Optional. The passphrase for an encrypted client private key file.

\--exclude <targets>

Optional. A list of targets to exclude from the operation. Valid targets are `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` or any individual service name returned by `tsm security internal-cert list`.

To use the shared certificate for all services except one, exclude that service here and then override it with the service’s own `tsm security internal-cert set` command. The last command applied determines which certificate is in use.

\--ignore-prompt

Optional. Perform the restart (if necessary) without prompting for confirmation. This option only suppresses the prompt; the restart behaviour is unchanged.

### Example

The following example applies one certificate set across all internal services except the TSM Controller, without prompting for a restart:

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

Set the KMS mode to AWS.

You will need the full ARN string from AWS KMS. This string is in the "General configuration" section of the AWS KMS management pages. The ARN is presented in this format: arn:aws:kms:<region>:<account>:key/<CMK\_ID>, for example, `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`.

For more information, see [AWS Key Management System](https://help.tableau.com/current/server-linux/en-gb/security_kms_aws.htm).

### Synopsis

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### Options

\--key-arn

Required. The `--key-arn` option takes a direct string copy from the ARN in the "General configuration" section of the AWS KMS management pages.

\--aws-region

Required. Specify a region as shown in the Region column in the [Amazon API Gateway table](https://docs.aws.amazon.com/general/latest/gr/rande.html).

### Example

For example, if your AWS KMS instance is running in `us-west-2` region, your account number is `867530990073`, and your CMK key is `1abc23de-fg45-6hij-7k89-1l0mn1234567`, then the command would be:

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

Set the KMS mode to Azure Key Vault.

**Note:** The KMS mode will display as "Azure Key Vault" when you run `tsm security kms status`, but you set it as "azure".

You will need the name of the Azure key vault and the name of the key in Azure.

For more information, see [Azure Key Vault](https://help.tableau.com/current/server-linux/en-gb/security_kms_azure.htm).

### Synopsis

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### Options

\--key-name

Required. The name of the asymmetric key stored in the Azure Key Vault.

\--vault-name

Required. Name of the Azure Key Vault.

### Example

For example, if your Azure Key Vault is named `tabsrv-keyvault` and your key is `tabsrv-sandbox-key01`, then the command would be:

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

Set or reset the KMS mode to local. Local is the default KMS mode. For more information, see [Tableau Server Key Management System](https://help.tableau.com/current/server-linux/en-gb/security_kms.htm).

### Synopsis

`tsm security kms set-mode local [global options]`

## tsm security kms status  

View the status of KMS configuration. The status returned includes:

- Status: OK indicates that the KMS is accessible by Tableau, or by the controller node if a multi-node installation.
- Mode: Local, AWS or Azure Key Vault. Indicates what KMS mode is being used.
- Encrypt and decrypt master encryption key:
    
    KMS stores a collection of master extract keys (MEKs). Each MEK has:
    
    - An ID, for example, 8ddd70df-be67-4dbf-9c35-1f0aa2421521
    - Either a “encrypt or decrypt key” or “decrypt-only key” status. If a key is "encrypt or decrypt", Tableau Server will encrypt new data with it. Otherwise, the key will only be used for decryption
    - A creation timestamp, for example, "Created at: 2019-05-29T23:46:54Z."
    - First transition to encrypt and decrypt: a timestamp indicating when the key became an encrypt or decrypt key.
    - Transition to decrypt-only: a timestamp indicating when the key transitioned to decrypt-only.

Other values returned depend on the KMS mode.

When the KMS mode is AWS, the following is returned:

- The ARN (ID) of the customer master key (CMK) .
- The region the CMK is in.
- The ID of the root master key (RMK) in use. The RMK is a key that is encrypted by the CMK. Tableau Server decrypts the CMK by making calls to AWS KMS. The RMK is then used to encrypt/decrypt the master extract key (MEK). The RMK can change, but there will be only one at a time.

When the KMS mode is Azure Key Vault, the following is returned:

- Vault name: The name of the Azure key vault.
- Azure Key Vault key name: The name of the key in the vault.

### Synopsis

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

Disable the Rserve connection.

For more information, see [Use R (Rserve) scripts in your flow](https://help.tableau.com/current/prep/en-gb/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

## tsm security maestro-rserve-ssl enable  

Configure a connection between an Rserve server and Tableau Server version 2019.3 or later.

For more information, see [Use R (Rserve) scripts in your flow](https://help.tableau.com/current/prep/en-gb/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

### Synopsis

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### Options

\--connection-type

Select `maestro-rserve-secure` to enable a secure connection or `maestro-rserve` to enable an unsecured connection. If you select `maestro-rserve-secure`, specify the certificate file path in the command line.

\--rserve-host

Host

\--rserve-port

Port

\--rserve-username

Username

\--rserve-password

Password

\--rserve-connect-timeout-ms

The connect timeout in milliseconds. For example `--rserve-connect-timeout-ms 900000`.

## tsm security maestro-tabpy-ssl disable  

Disable the TabPy connection.

For more information, see [Use Python scripts in your flow](https://help.tableau.com/current/prep/en-gb/prep_scripts_TabPy.htm).

## tsm security maestro-tabpy-ssl enable  

Configure a connection between a TabPy server and Tableau Server version 2019.3 or later.

For more information, see [Use Python scripts in your flow](https://help.tableau.com/current/prep/en-gb/prep_scripts_TabPy.htm).

### Synopsis

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### Options

\--connection-type

Select `maestro-tabpy-secure` to enable a secure connection or `maestro-tabpy` to enable an unsecured connection. If you select `maestro-tabpy-secure`, specify the certificate file -cf<certificate file path> in the command line.

\--tabpy-host

Host

\--tabpy-port

Port

\--tabpy-username

Username

\--tabpy-password

Password

\--tabpy-connect-timeout-ms

The connect timeout in milliseconds. For example `--tabpy-connect-timeout-ms 900000`.

## tsm security regenerate-internal-tokens  

This command performs the following operations:

1. Stops Tableau Server if it is running.
2. Generates new internal SSL certificates for Postgres repository the search server.
3. Generates new passwords for all of the internally managed passwords.
4. Updates all Postgres repository passwords.
5. Generates a new encryption key for asset key management and encrypts the asset key data with the new key.
6. Generates a new encryption key for configuration secrets (master key) and encrypts the configuration with it.
7. Reconfigures and updates Tableau Server with all of these secrets. In a distributed deployment, this command also distributes the reconfiguration and updates across all nodes in the cluster.
8. Regenerates a new master key, adds it to the master keystore file, and then creates new security tokens for internal use.
9. Starts Tableau Server.

If you plan to add a node to your cluster after you have run this command, then you will need to generate a new node configuration file to update the tokens, keys, and secrets that are generated by this command. See [Install and Configure Additional Nodes](https://help.tableau.com/current/server-linux/en-gb/install_additional_nodes.htm).

For more information about internal passwords see [Manage Server Secrets](https://help.tableau.com/current/server-linux/en-gb/security_secret_storage.htm).

### Synopsis

`tsm security regenerate-internal-tokens [options] [global options]`

### Options

\--ignore-prompt

Optional.

Perform a restart (if necessary) without prompting. This option only suppresses the prompt. The restart behaviour is unchanged.

\--request-timeout <timeout in seconds>

Optional.

Wait the specified amount of time for the command to finish. Default value is 1800 (30 minutes).

## tsm security repository-ssl disable

Stop encrypting traffic between the repository and other server components, and stop support for direct connections from Tableau clients.

This deletes the certificate and key file being used. If you were using a custom certificate (an option starting with version 2026.2.0)

Beginning with version 2026.2.0, if you are using a custom SSL certificate and key for encrypted repository communication, this command will remove both the custom certificate and key file. If you want to re-enable repository SSL, you will need to provide the files again.

### Synopsis

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

This command enabled SSL encryption for communications with the PostgreSQL repository. The usage and behaviour of the command depend on which version of Tableau Server you have.

### Versions up to and including 2025.3.x

- Local repository
    
    When the repository is local, use this to enable SSL encryption and automatically generate the server’s `.crt` and `.key` files used for encrypted traffic between the Postgres repository and other server components.
- External repository
    
    When using an external repository, the command imports the server’s `.crt` and `.key` files used to encrypt traffic between external PostgreSQL repository and Tableau Server components.

Enabling this also gives you the option to enable SSL over direct connections from Tableau clients to the server.

### Version 2026.2.0 or later

In addition to the command functionality described above, starting in version 2026.2.0, you also have the option to specify a custom certificate by including the path to a valid PEM-encoded x509 certificate file and a key file. If you use a custom certificate, the options for Repository SSL cannot be changed in the TSM web UI. See [Options](#RepoEnable-Options) below for details on how to configure Tableau to use a custom certificate for repository SSL.

### Synopsis

`tsm security repository-ssl enable [options] [global options]`

### Options

\-i, --internal-only

Optional. This option only applies when the repository is local to Tableau Server. This option should not be used for Tableau Server configured with External Repository.

When set to `--internal-only`, Tableau Server uses SSL between the repository and other server components, and it supports but does not require SSL for direct connections through **tableau** or **readonly** users.

If this option is not set, Tableau Server requires SSL for traffic between the repository and other server components, as well as for direct connections from Tableau clients (for connections through the **tableau** or **readonly** users).

When you specify this option, you must also complete the steps described in [Configure Postgres SSL to Allow Direct Connections from Clients](https://help.tableau.com/current/server-linux/en-gb/ssl_config_direct_cx.htm).

\-c, --certificate

Optional. The behaviour of this option changes depending on which version of Tableau Server you have:

- Versions 2021.4.0 to 2025.3.x – this option is only applicable to Tableau Server configured with an External Repository and can be used to enable or disable SSL connections post-installation. This option allows you to enable the use of SSL/TSL connections between Tableau Server and the External Repository. When using this option, provide the full path to the SSL certificate file including the file name for the External Repository. This file is the same as the one used when enabling the external repository.
- Versions 2026.2.x and later – this option applies to both Internal Repository and External Repository installations and can be used post-installation to enable or disable SSL connections. This option can also be used to specify a custom certificate when you also include the full path to the SSL certificate file, including the file name, and use the `--key-file` option to specify the RSA or DSA private key file associated with the certificate.

\--key-file

Added in version 2026.2.0

Optional. Specify a valid RSA or DSA private key file, with the extension `.key`. Use this together with the `--certificate` option to specify a custom SSL certificate.

\--passphrase

Added in version 2026.2.0

Optional. Key files can be passphrase protected if desired. Ensure that the related cryptographic algorithm is supported by the version of Tableau Server you are running. Tableau Server uses OpenSSL to open password-protected key files.

\--chain-file

Added in version 2026.2.0

Optional. If applicable, specify the path to a valid certificate chain file that includes the server certificate followed by its intermediate CA certificates.

## tsm security repository-ssl get-certificate-file

Get the public certificate file used for SSL communication with the Tableau repository. The certificate file is distributed automatically to internal clients of the repository in the Tableau Server cluster. To enable remote clients to connect over SSL to the repository, you must copy the public certificate file to each client.

Beginning in version 2026.2.0, this command also gets the public certificate when custom repository certificates are enabled.

This command works only for Tableau Server that uses a local Repository and will result in an error when Tableau Server is configured with an External Repository.

### Synopsis

`tsm security repository-ssl get-certificate-file [global-options]`

### Options

\-f, --file

Required.

Full path and file name (with `.cert` extension) where the certificate file should be saved. If a duplicate file exists it will be overwritten.

## tsm security repository-ssl list

Returns the existing repository (Postgres) SSL configuration.

### Synopsis

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**Version:** Added in version 2022.1

Generates new certificates, keys and trust stores used by the Coordination Service for secure connections.

### Synopsis

`tsm security rotate-coordination-service-secrets [options][global options]`

### Options

\--coord-svc-restart-timeout <seconds>

Optional.

Wait the specified number of seconds for Coordination Service to restart. Default: 1200 (20 minutes).

\--ignore-prompt

Optional.

Perform a restart (if necessary) without prompting.

\--request-timeout <seconds>

Optional.

Wait the specified number of seconds for the command to finish. Default: 1800 (30 minutes).

## Global options

\-h, --help

Optional.

Show the command help.

\-p, --password <password>

Required, along with `-u` or `--username` if no session is active.

Specify the password for the user specified in `-u` or `--username`.

If the password includes spaces or special characters, enclose it in quotes:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optional.

Use the specified address for Tableau Services Manager. The URL must start with `https`, include port 8850, and use the server name not the IP address. For example `https://<tsm_hostname>:8850`. If no server is specified, `https://<localhost | dnsname>:8850` is assumed.

\--trust-admin-controller-cert

Optional.

Use this flag to trust the self-signed certificate on the TSM controller. For more information about certificate trust and CLI connections, see [Connecting TSM clients](https://help.tableau.com/current/server-linux/en-gb/tsm_overview.htm#Connecti).

\-u, --username <user>

Required if no session is active, along with `-p` or `--password`.

Specify a user account. If you do not include this option, the command is run using credentials you signed in with.