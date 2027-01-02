---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9e9968ec869eede43ab5440815c86597111c7adf2c8b54bd483ee277177cd29
title: Configure Your Environment for Jenkins
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/ci/sfdx-dev-ci-jenkins-config-env.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins-config-env.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59df5e1026ad4cce70c578c09e828869dd826c36e854966ef3243efd1e714a4e
products:
  - Salesforce Platform
---

# Configure Your Environment for Jenkins

Before integrating your Dev Hub and scratch orgs into your existing Jenkins framework, configure your Jenkins environment. Our example assumes that you’re working in a package development model.

1.  In your Dev Hub org, [create a connected app](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth-connected-app.md) as described by the JWT-based authorization flow. This step includes obtaining or [creating a private key and digital certificate](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth-key-and-cert.md).

    Make note of your consumer key (sometimes called a client ID) when you save the connected app. You need the consumer key to set up your Jenkins environment. Also have available the private key file used to sign the digital certificate.

2.  On the computer that’s running the Jenkins server, do the following.


    1.  Download and install Salesforce CLI.

    2.  Store the private key file as a Jenkins Secret File using the [Jenkins Admin Credentials interface](https://wiki.jenkins-ci.org/display/JENKINS/Credentials+Binding+Plugin). Make note of the new entry’s ID.

        You later reference this Credentials entry in your Jenkinsfile.

    3.  Set the following variables in your Jenkins environment.

        -   SF_USERNAME—The username for the Dev Hub org, such as juliet.capulet@myenvhub.com.
        -   SF_INSTANCE_URL—The login URL of the Salesforce instance that hosts the Dev Hub org. The default is https://login.salesforce.com. We recommend that you update this value to the My Domain login URL for the Dev Hub org. You can find an org’s My Domain login URL on the My Domain page in Setup.
        -   SF_CONSUMER_KEY—The consumer key that was returned after you created a connected app in your Dev Hub org.
        -   SERVER_KEY_CREDENTALS_ID—The credentials ID for the private key file that you stored in the Jenkins Admin Credentials interface.
        -   PACKAGE_NAME-The name of your package, such as My Package.
        -   PACKAGE_VERSION-The version of your package, which starts with 04t.
        -   TEST_LEVEL-The test level for your package, such as RunLocalTests.
        The names for these environment variables are just suggestions. You can use any name as long as you specify it in the Jenkinsfile.

        You can also optionally set the SF_AUTOUPDATE_DISABLE variable to `true` to disable auto-update of Salesforce CLI. CLI auto-update can interfere with the execution of a Jenkins job.

3.  Set up your Salesforce DX project so that you can create a scratch org.

4.  (Optional) Install the Custom Tools Plugin into your Jenkins console, and create a custom tool that references Salesforce CLI. The Jenkins walkthrough assumes that you created a custom tool named toolbelt in the /usr/local/bin directory, which is the directory in which Salesforce CLI is installed.

**See Also**

- [Authorize an Org Using the JWT Flow](https://developer.salesforce.com/docs/platform/sfdx-dev/auth/sfdx-dev-auth-jwt-flow.md)
- [_Salesforce CLI Setup Guide_](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup)
- [Jenkins: Credentials Binding Plugin](https://wiki.jenkins-ci.org/display/JENKINS/Credentials+Binding+Plugin)
- [Project Setup](https://developer.salesforce.com/docs/platform/sfdx-dev/workspace-setup/sfdx-dev-workspace-setup.md)
