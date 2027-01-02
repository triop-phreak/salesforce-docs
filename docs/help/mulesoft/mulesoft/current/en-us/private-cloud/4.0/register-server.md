---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 73580c981a9e0286e1942802e5385b1512f4ffa3a5a173e3fc455e10d3dc4cdf
title: Troubleshooting Mule Runtime Engine Registration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.0/register-server.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.0/register-server
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d62fb1bae42e5d6a3e2c22ef2303d2e77f302305f76828fc756f645161587ee2
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.0
---

# Troubleshooting Mule Runtime Engine Registration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you encounter a Mule runtime engine (Mule) registration error when
[creating a server in Runtime Manager](https://docs.mulesoft.com/runtime-manager/servers-create), configure Mule to
trust the TLS certificates you are using.

To do so:

1.  Get the public certificate for Anypoint Platform Private Cloud Edition (Anypoint Platform PCE).

2.  Add the certificate to the truststore of the JVM you are using for Mule.

Using the following example, set `$ANYPOINT_DNS` to your DNS for Anypoint Platform PCE. Replace the
keystore location and password for your JVM truststore.

$ keytool -printcert -sslserver $ANYPOINT\_DNS:443 -rfc > /tmp/PCE\_Certificate.cer $ keytool
-importcert -alias anypoint.my-company -keystore <path to keystore> -storepass changeit -file
/tmp/PCE\_Certificate.cer

For more information about the CA certificate truststore, see your JVM vendor’s documentation:
[Oracle documentation](https://docs.oracle.com/).

## See Also

- [Managing Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/4.0/operating-about)
