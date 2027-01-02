---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 602b5de06f31c0ced2595537695ed7a446326ea4401c4aac03031c1684a320d0
title: Continuous Integration Using Jenkins
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/ci/sfdx-dev-ci-jenkins.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfed7243003821fb97fbce96417de6b88a0497670378b40895a4e072bc743827
products:
  - Salesforce Platform
---

# Continuous Integration Using Jenkins

Jenkins is an open-source, extensible automation server for implementing continuous integration and continuous delivery. You can easily integrate Salesforce DX into the Jenkins framework to automate testing of Salesforce applications against scratch orgs.

To integrate Jenkins, we assume:

- You are familiar with how Jenkins works. You can configure and use Jenkins in many ways. We focus on integrating Salesforce DX into Jenkins multibranch pipelines.
- The computer on which the Jenkins server is running has access to your version control system and to the repository that contains your Salesforce application.

- **[Configure Your Environment for Jenkins](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins-config-env.md)**


    Before integrating your Dev Hub and scratch orgs into your existing Jenkins framework, configure your Jenkins environment. Our example assumes that you’re working in a package development model.

- **[Jenkinsfile Walkthrough](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins-sample-walkthrough.md)**


    The sample Jenkinsfile shows how to integrate your Dev Hub and scratch orgs into a Jenkins job. The sample uses Jenkins Multibranch Pipelines. Every Jenkins setup is different. This walkthrough describes one of the ways to automate testing of your Salesforce applications. The walkthrough highlights Salesforce CLI commands to create a scratch org, upload your code, and run your tests.

- **[Sample Jenkinsfile](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-ci-jenkins-code.md)**


    A Jenkinsfile is a text file that contains the definition of a Jenkins Pipeline. This Jenkinsfile shows how to integrate Salesforce CLI commands to automate testing of your Salesforce applications using scratch orgs.

**See Also**

- [Jenkins](https://jenkins.io/)
- [Pipeline-as-code with Multibranch Workflows in Jenkins](https://jenkins.io/blog/2015/12/03/pipeline-as-code-with-multibranch-workflows-in-jenkins/)
