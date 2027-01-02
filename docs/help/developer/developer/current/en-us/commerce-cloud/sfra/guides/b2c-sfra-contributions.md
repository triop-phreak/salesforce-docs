---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e5c95403c64bb07129859cb854af4b54ce79dbf54b721466470f09606eabf9
title: Contribute to SFRA
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/sfra/guides/b2c-sfra-contributions.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-sfra-contributions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926d00575e06b2e7e15d21a80a64566918a41842f916fd6e081bd866aaf93713
products:
  - B2C Commerce
---
# Contribute to SFRA

Fix or report a bug or contribute to the SFRA cartridges.

## Reporting a Bug or Requesting a Change

If you find a bug, let us know by entering the bug for the Storefront Reference Architecture repository.

## Fixing Bugs and Contributing to the Cartridge

Do you have some extra time and want to contribute? This section talks about the process of working on issues or adding functionality.

### Downloading and Developing

1.  Fork the Storefront Reference Architecture repository.
2.  Clone your fork to your local machine.
3.  Set your Git upstream to the Storefront Reference Architecture repository.
4.  Create a branch and add your code.

### Testing Locally

1.  Make sure to run `eslint` to lint your code before committing. If you want to contribute regularly, consider adding a Git hook to automatically lint your code before you commit.
2.  Run the automation tests locally.

### Submitting a Pull Request

1.  Push your changes.
2.  Submit the pull request to the main branch.
3.  Give read access permission for your fork to the Jenkins account and the testing team. See following section.
4.  Check whether the pull request has passed the automated testing.

### Giving Read Access Permission For Your Fork

1.  In GitHub, go to the page for your fork.
2.  In the left sidebar, click **Settings**.
3.  Click **User and group access**.
4.  Grant read access to the following users: `sg-jenkins`.

### What Happens After You Submit a Pull Request?

B2C Commerce Engineering reviews your pull request to determine if it's something we can pull into the code. If the change isn't accepted, the request is declined with a comment. If the change is accepted and passes all tests, the change is merged into the SFRA main branch.

**note:** If further changes are needed before the pull request to be accepted, Engineering leaves a comment on the pull request.

### Contacting The Team About a Pull Request

If you have a question about the status of a pull request, contact Engineering by adding a comment to the pull request.

### Making a Change to a Pull Request

If your pull request fails tests, troubleshoot the problem and change the pull request. To debug test failures, request Engineering to send you the log from the test failures. When you have committed your changes, rebase and remove the extra commit message.

```
git commit -a -m "Update1"
git rebase -i HEAD~2 git push origin *branchname* --force
```
