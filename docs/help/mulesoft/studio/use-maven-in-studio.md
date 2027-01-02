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
[Add a CA Certificate to the Anypoint Studio JDK](add-ca-certificate-studio-jdk).

## See Also

- [Configure Studio to Use Your Own Maven](configure-studio-to-use-your-own-maven)

- [Maven Preferences Reference](maven-preferences-reference)
