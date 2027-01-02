---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c2186d7d7cd85f46c23778256453fa692d3ce09b9933b7a3609b818c18d4069
title: Submit to DCN for Security Assessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/submit-to-dcn-for-security-assessment/cr-submit-to-dcn-for-security-assessment.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-submit-to-dcn-for-security-assessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcb1eac71a77692dabd307be42a8fd8b424beaa0227858d178c9b74c33857983
products:
  - Data 360
---
# Submit to DCN for Security Assessment

Submit the tested package version to the Data 360 Collaboration Network (DCN) Security Assessment, and monitor its results. The assessment reviews the package for security before you distribute it.

**note:** The Data 360 Collaboration Network Security Assessment is a Data 360-specific process. It's separate from AgentExchange or AppExchange security review.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed                   |                                                             |
| ----------------------------------------- | ----------------------------------------------------------- |
| To submit to DCN for security assessment: | System Administrator or Data Cloud Architect Permission Set |

## Submit the Package Version

Submit the exact tested Subscriber Package Version ID from the DCN Partner Portal.

1. Confirm that you installed and tested the exact managed 2GP version that you intend to publish.
2. Confirm that the subscriber package version ID begins with `04t`. Don't submit an `08c` request ID.
3. In the DCN partner portal, open the project for the data kit.
4. Submit the security assessment using the exact `04t` subscriber package version ID that you tested in [Test Your Data Kit](https://developer.salesforce.com/docs/data/clean-rooms-implementation/test-your-data-kit/cr-test-your-data-kit.md).
5. Monitor the partner portal for automated results, findings, status changes, and reviewer requests.

The DCN assessment service installs and evaluates the submitted version in its configured review org. Don't provide review org credentials.

Automated results are typically available within two business days. Final approval depends on submission completeness, required remediation, and complexity. Complex assessments that need manual review can take up to two weeks. These time frames are estimates, not guaranteed approval dates.

Approval applies only to the submitted package version. If remediation creates a `04t`, install and test the new version, and submit a new assessment. Security assessment approval doesn't automatically publish the listing or authorize unrestricted distribution.

## Post the Approved Package

After approval, complete the DCN publication and explicit distribution steps to make the package available through Data 360 Collaboration Network.

Publish your solution from the project record. 

1. Open the project record for the managed package.
2. In the action bar on the Provider Project page layout, click **Publish**.
3. On the confirmation screen, click **Yes, publish my Solution**.

To unpublish your solution, click **Unpublish**.

You're done when the partner portal shows approval for your `04t` and you complete the publication and distribution steps.
