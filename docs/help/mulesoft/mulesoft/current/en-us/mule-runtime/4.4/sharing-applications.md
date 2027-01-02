---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cef4e606a6e227353e6d45f52410e5f7372ccd502d3ff8b7cab45007358ae778
title: Share Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/sharing-applications.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/sharing-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9525a91044b66c29dbea87fd0e1c0ed1f01ad58d0f47ebf3f8ab1754d65ef29e
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
keywords: sharing applications, sharing,
---

# Share Applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When working on a team, a Mule runtime engine project increases in size, increases in its number of
developers who need to collaborate, and the need to run the project in both test and production
environments. However, you can offset this project growth by sharing applications.

Sharing applications is an opportunity for splitting work across teams, whether these teams work on
the same overarching project or on different projects that they intent for reuse. Because
applications are stored in self-contained archives, they can be shared via a simple file or web
server.

To share applications, follow these steps:

1.  Document the name and content of the properties file that each application is expecting to
    use.  
    The administrators who deploy and run the Mule application can encrypt the properties file as
    detailed in [Secure Configuration Properties](https://docs.mulesoft.com/mule-runtime/4.4/secure-configuration-properties). Administrators
    must keep the decryption key of the properties file secure.

2.  Generate the file used to share the application in one of the following two ways:

    - Export the application from Anypoint Studio and generate a deployable archive `.jar` file.

    - Package your application into one of the following three types of `.jar` files using the Mule
      Maven Plugin:

      - Deployable archive `.jar` file to deploy into a running Mule runtime engine.

      - Mule app package `.jar` file to import into Studio.

      - Mule app lightweight package `.jar` file to then import it into Studio.

3.  Share the `.jar` file with other developers, as appropriate.

## See Also

- [Exporting Projects from Studio](https://docs.mulesoft.com/studio/import-export-packages#export-project-studio)

- [Mule Application Packaging](https://docs.mulesoft.com/mule-runtime/4.4/package-a-mule-application)
