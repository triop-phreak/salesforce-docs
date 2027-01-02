---
product: Anypoint Platform Private Cloud Edition
version: 4.3
is-latest-version: true
---

# Troubleshooting Mule Runtime Engine Registration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If you encounter a Mule runtime engine (Mule) registration error when
[creating a server in Runtime Manager](../../runtime-manager/servers-create), configure Mule to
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

- [Managing Anypoint Platform PCE](operating-about)
