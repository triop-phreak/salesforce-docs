---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7c52e0a78536512d8a8a3b3fc49f107f2e61e04a1d7bd8284f5a3fb18d82d4e
title: Introducing Apex
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/intro/apex-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4da6bb13b0c4747997aed3d7ab11b3f6a668fb617bdcaf1d06bdb69990d64236
products:
  - Salesforce Platform
---

# Introducing Apex

Apex code is the first multitenant, on-demand programming language for developers interested in building the next generation of business applications. Apex revolutionizes the way developers create on-demand applications.

While many customization options are available through the Salesforce user interface, such as the ability to define new fields, objects, workflow, and approval processes, developers can also use the SOAP API to issue data manipulation commands such as `delete()`, `update()` or `upsert()`, from client-side programs.

These client-side programs, typically written in Java, JavaScript, .NET, or other programming languages, grant organizations more flexibility in their customizations. However, because the controlling logic for these client-side programs is not located on Salesforce servers, they are restricted by the performance costs of making multiple round-trips to the Salesforce site to accomplish common business transactions, and by the cost and complexity of hosting server code, such as Java or .NET, in a secure and robust environment.

- [What is Apex?](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-what-is-apex.md)


    Apex is a strongly typed, object-oriented programming language that allows developers to execute flow and transaction control statements on Salesforce servers in conjunction with calls to the API. Using syntax that looks like Java and acts like database stored procedures, Apex enables developers to add business logic to most system events, including button clicks, related record updates, and Visualforce pages. Apex code can be initiated by Web service requests and from triggers on objects.

- [Understanding Apex Core Concepts](https://developer.salesforce.com/docs/platform/apex-dev/references/quickstart/apex-qs-core-concepts.md)


    Apex code typically contains many things that you're familiar with from other programming languages.

- [When Should I Use Apex?](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-when-use-apex.md)


    Salesforce provides the ability to customize prebuilt apps to fit your organization. For complex business processes, you can implement custom functionality and user interfaces with a variety of tools, including Apex and Lightning Components.

- [How Does Apex Work?](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-how-does-apex-work.md)


    All Apex runs entirely on-demand on the Lightning Platform. Developers write and save Apex code to the platform, and end users trigger the execution of the Apex code via the user interface.

- [Developing Code in the Cloud](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-intro-apex-limitation.md)


    The Apex programming language is saved and runs in the cloud—the multitenant platform. Apex is tailored for data access and data manipulation on the platform, and it enables you to add custom business logic to system events. While it provides many benefits for automating business processes on the platform, it is not a general purpose programming language.
