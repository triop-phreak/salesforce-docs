---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be8af06b00925c99e7685758120114c37c593f7a9199cc50128f16a6c7af9688
title: Test Your Data Kit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/test-your-data-kit/cr-test-your-data-kit.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-test-your-data-kit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1176749b6fd26eae469dca59421e42056aea6b5e37058443ad62cc43747ed054
products:
  - Data 360
---
# Test Your Data Kit

Install the promoted package version in the separate test org, and confirm that the packaged data kit deploys. This task verifies the same artifact that you submit and distribute. Don't test by deploying the builder org's unpackaged metadata.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To test your data kit:  | System Administrator or Data Cloud Architect Permission Set |

## Install and Deploy the Data Kit

1. Copy the installation URL that the CLI returned when you created the package version in this step, and open it in a new browser window.
2. Log in to the test org.
3. On the installation page, select **Install for Admins Only**.
4. Acknowledge the warning. The warning is expected for packages that haven't passed Security Assessment. Salesforce removes it before customer distribution, after a successful DCN Security Assessment or AgentExchange Security Review.
5. Select **Install**.
6. In the test org, go to Data Cloud Setup, Developer Tools, and then Data Kits.
7. Open the installed data kit.
8. Before you deploy, confirm these items.
   - The clean room package appears in Clean Room Packages (CRP).
   - The clean room package appears on the Publishing Sequence tab.

   If either item is missing, don't continue. Correct the data kit configuration in the builder org, and create a package version.

9. Select **Data Kit Deploy**.
10. Leave data space set to **Default**. A data space is a logical partition of data in Data 360.
11. Select **Deploy**.

See Also: [Deploy Data Kit Components in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5).

## Verify the Package Version

Mark the `04t` version as verified only after you confirm all these items.

- The intended version is installed.
- All expected templates are present.
- Deployment succeeds.
- The publishing sequence remains available.
- Package Builder mappings are correct.
- A representative template flow works.
Record the `04t` and your supporting evidence in the tracker. Test every new `04t` before submission.

If deployment fails, confirm that Data 360 is fully active in the test org and that you saved the publishing sequence in the builder org.

You're done when the tracker marks the `04t` as verified with supporting evidence.
