---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7307b5d513d529c8cf383346eb8eea9ea539127f5c303d65620dd73b5ccaeca6
title: Use Maven in Anypoint Studio
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/use-maven-in-studio.md
canonical_url: https://docs.mulesoft.com/studio/use-maven-in-studio
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c5447c5de8dcbc3c14261d815742d562b95a6c5a639ec57a378b40d0a62ee645
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Use Maven in Anypoint Studio

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Studio works with Maven to help you streamline the development process, making it easier to manage
dependencies and build applications consistently across different machines.

By default, Anypoint Studio comes with an embedded version of Maven that is used to build Mule
projects. However, you can configure Studio to use your own installation of Maven.

When using your own Maven installation in Anypoint Studio, you can control the version and
configuration of Maven that is used in your project, and integrate your Mule project with other
systems that use Maven, such as continuous integration and deployment tools.

If Maven cannot download dependencies in Studio because a private CA signs the repository
certificate, add that certificate to the JDK that starts Studio. See
[Add a CA Certificate to the Anypoint Studio JDK](https://docs.mulesoft.com/studio/add-ca-certificate-studio-jdk).

## See Also

- [Configure Studio to Use Your Own Maven](https://docs.mulesoft.com/studio/configure-studio-to-use-your-own-maven)

- [Maven Preferences Reference](https://docs.mulesoft.com/studio/maven-preferences-reference)
