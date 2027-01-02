---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86b774b319ecbe3518e5bb1e04341b041863af01170c015b62852e40924d0216
title: Use Salesforce CLI from Behind a Company Firewall or Web Proxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-install-cli-firewall.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-cli-firewall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fad358c35a5f30e270cb839ceadf0c54002f03a83e5bb204319e90aa7d3657c0
products:
  - Salesforce Platform
---

# Use Salesforce CLI from Behind a Company Firewall or Web Proxy

If you install or update Salesforce CLI on a computer that’s behind a company firewall or web proxy, you sometimes receive error messages. In this case, you must further configure your system.

You get this type of error when you run a command after installing Salesforce CLI behind a firewall or web proxy. This error is from a Linux computer, but Windows and macOS users sometimes see a similar error.

```nolang
@salesforce/cli: Updating CLI... !
 ▸  'ECONNRESET': tunneling socket could not be established, cause=connect EHOSTUNREACH 0.0.23.221:8080 - Local (10.126.148.39:53107)
```

To address this issue, run these commands from your terminal or Windows command prompt, replacing _username:pwd_ with your web proxy username and password. If your proxy doesn’t require these values, omit them. Also replace _proxy.company.com:8080_ with the URL and port of your company proxy.

```nolang
npm config set https-proxy https://username:pwd@proxy.company.com:8080
npm config set proxy https://username:pwd@proxy.company.com:8080
```

Then set the HTTP_PROXY or HTTPS_PROXY environment variable to the full URL of the proxy. For example, on UNIX:

```nolang
export HTTP_PROXY=https://username:pwd@proxy.company.com:8080
```

```nolang
export HTTPS_PROXY=https://username:pwd@proxy.company.com:8080
```

On a Windows machine:

```nolang
set HTTP_PROXY=https://username:pwd@proxy.company.com:8080
```

```nolang
set HTTPS_PROXY=https://username:pwd@proxy.company.com:8080
```

## If You Still See an Error

**Your Proxy Requires an Extra Certificate Authority**

If you set the proxy environment variable, and you still see error messages, it’s possible that your proxy requires an extra certificate authority (CA). Ask your IT department where to find or download the certificates.

Set this environment variable to point to the CA file: [NODE_EXTRA_CA_CERTS](https://nodejs.org/api/cli.html#cli_node_extra_ca_certs_file).

**Your Corporate Network Is Blocking Salesforce Hosts**

It’s possible that your corporate network is blocking the Salesforce hosts for updating or installing Salesforce CLI. Contact your IT department ﻿add these URLs to your allowlist:

- `https://developer.salesforce.com/media/salesforce-cli`
- `https://registry.npmjs.org`

As written, these URLs aren't meant to actually go anywhere. Rather, they act as prefixes for the bucket of Salesforce CLI artifacts that you can dowload, such as [installation TAR files](https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-install-cli.md#install-the-cli-with-a-tar-file), or install from the [npm registry](https://www.npmjs.com/package/@salesforce/cli?activeTab=versions).
