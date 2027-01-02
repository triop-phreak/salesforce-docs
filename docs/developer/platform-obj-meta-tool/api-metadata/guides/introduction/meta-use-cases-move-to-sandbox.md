---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce42391458ed3e57c58245ae6e2ea6d88a11a0d13f83da0424e71e339909c4b
title: Move Metadata to a Sandbox at Integration Points
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-move-to-sandbox.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-move-to-sandbox.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9057d2df83e05a3c6cbff41bea13612dfba5959305ef4b38b455a67e3af60c3
products:
  - Salesforce Platform
---

# Move Metadata to a Sandbox at Integration Points

During development, use Metadata API to move metadata to sandboxes for integrating changes, testing, and collaborating with your team.

After developing on your own in a scratch org or your local file system, combine work from your team at integration points in a sandbox. Sandboxes are development environments that you can use to integrate and test changes from multiple developers. Admins often create and assign sandboxes. To create a sandbox on the Salesforce UI, navigate to Setup. Next, in the Quick Find box, search for sandboxes.

You have several levels of sandboxes to choose from with differing amounts of data. The Developer sandbox and Developer Pro sandbox are development environments where you build customizations and test changes on fictional data. The Partial Copy sandbox and Full sandbox are testing environments loaded with copies of production data. Move metadata to different sandboxes with a Metadata API deploy command depending on your development and testing needs.

Outside of Metadata API, admins typically use change sets to send customizations from one sandbox to another. Unlike Metadata API calls, you must build change sets manually. To add components to a continuous integration system more easily, you can automate Metadata API calls on Salesforce CLI.

**See Also**

- [Sandbox Types and Templates](https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5)
- [Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets.htm&type=5)
- [Continuous Integration](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_ci.htm)
