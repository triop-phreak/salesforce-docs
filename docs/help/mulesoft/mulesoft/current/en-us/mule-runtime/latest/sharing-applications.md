---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22861d8ed02c7065a0b9fef7565497a1f6056642b35002b8d9ce4b8024b31180
title: Share Applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/sharing-applications.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/sharing-applications
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f9d8f901fa336134080bf9bd9ba930d03ae285f52ee8b76bffd5e3035ffb2cac
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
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
    detailed in [Secure Configuration Properties](https://docs.mulesoft.com/mule-runtime/latest/secure-configuration-properties). Administrators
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

- [Mule Application Packaging](https://docs.mulesoft.com/mule-runtime/latest/package-a-mule-application)
