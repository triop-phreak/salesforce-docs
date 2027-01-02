---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10de946ec22f6b677d50e9c13682a2f6e11012454da7ea037c5b95a7cf75e83b
title: Use Source Control
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/source-control/codebuilder-source-control.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-source-control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1df6227e50e6808cbfd36160d2f43e4d2cbbfb5c892687c26074ddb51525cedc
products:
  - Agentforce
---
# Use Source Control

**warning:** Starting from 10 December 2026, production and sandbox instances, and their data are permanently deleted after 15 days of inactivity. To avoid losing important data, make sure that you store your data in source control.

**note:** Inactive instances and their data are permanently deleted after:

- Scratch Orgs: 7 days of inactivity
- Production and Sandbox: 30 days of inactivity

See [Known Issues and FAQ](https://developer.salesforce.com/docs/platform/code-builder/get-started/codebuilder-known-issues.md) for details.

With Salesforce DX, you can change the way your team defines their source of truth. Instead of getting the latest version of code or metadata from an org, your team can use a centralized source control system, such as git and GitHub. This style of managing development artifacts (metadata) is called source-driven development. Shifting to source-driven development doesn't eliminate conflicts in code or metadata, or change the need to communicate clearly across teams. However, it does put the burden of organizing, managing, and resolving changes into a source-control system, which is built to do this job efficiently.

Source-driven development can also give you and your team greater visibility (and audit history) into the changes made to your org and better ways to undo changes that have a negative impact. Source-driven development in DX also helps your team to scale by enabling multiple developers to collaborate without stepping on each others' toes.

Work saved in your Agentforce Vibes IDE environment is still there when you return, but Agentforce Vibes IDE isn’t suited for permanent storage. A source control system is an ideal place to save your changes before you close the Agentforce Vibes IDE tab.

## Repository Accessibility and Supported Configurations

Agentforce Vibes IDE works seamlessly with Git repositories that are accessible through the public internet. It supports both public and private repositories as long as they can be reached using an unrestricted URL. As a result, developers have the flexibility to use a variety of source control setups.

However, there are a few things to keep in mind:

- Agentforce Vibes IDE doesn’t support repositories hosted on private networks or behind VPNs, such as those on GitHub Enterprise Server.
- If your setup includes a proxy or private network, Agentforce Vibes IDE is probably not compatible.
- While Agentforce Vibes IDE doesn’t natively support VPNs, an OpenVPN extension is available in the Open VSX Marketplace. This extension provides a potential workaround, but it hasn’t been officially tested or supported by Salesforce. Users can explore this option at their discretion.

For optimal performance, make sure your repositories are publicly accessible and free from network restrictions.

For more information on using source control with a DX project, see Salesforce DX Developer Guide: [Project Setup](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_workspace_setup.htm).

## Enhance your Development Experience with Extensions

Agentforce Vibes IDE supports extensions from the Open VSX Marketplace, so you can customize and extend its functionality. Agentforce Vibes IDE comes preinstalled with the Salesforce Extension Pack and Salesforce CLI. You can also install tools that align with your workflow, such as Bitbucket, Jira integrations, or third-party CLI tools available on [npm](https://www.npmjs.com/). These tools help you be more productive and have a desktop-like experience in your browser. They also streamline your workflows and keep your version control practices efficient.

## See Also

- github.com: [GitHub Enterprise](https://github.com/enterprise)
