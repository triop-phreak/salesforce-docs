---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 183c646735c52c0db18c43e0520249277c4550ddd297c559d98f436b8b1429d6
title: Upload the Marketing Cloud Personalization Data Model to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_upload_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_upload_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c293d132526cfaca76a52e6b1407cd7eab277557aaeb097efe9a75e5e551e63
description: After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Upload the Marketing Cloud Personalization Data Model to Data 360

After downloading the metadata zip file, you can use the Salesforce CLI to upload the file to Data 360.

Before uploading the Marketing Cloud Personalization metadata file, make sure to:

- Install the Salesforce CLI. See [Install Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_install_cli.htm) for details.
- Have a target org configured that contains Data 360, and that Data 360 is operational.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_warning.png)

Warning We strongly discourage uploading your metadata package to production data spaces in Data 360. This package is intended only for sandbox data spaces.

To upload the data model file:

1. Create a local Salesforce DX (SFDX) project. For example:
    
    sf project generate --name <project\_name>
2. (Optional) If you plan to use a sandbox org to test Personalization configuration before deployment, edit the sfdx-project.json in the SFDX project, and set the sfdcLoginUrl value to the login URL of the target org. You can then change [login.salesforce.com](http://login.salesforce.com) to [test.salesforce.com](http://test.salesforce.com).
3. While in the SFDX project, authenticate with the target org. For example:
    
    sf org login web --alias <target-org>
4. Upload the unmanaged data package from the SFDX project to the target org. For example:
    
    sf project deploy start --<target-org> --metadata-dir <path\_to\_zip\_file>

#### See Also

- [What to Know About Transferring the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_what_to_know.htm&release=264.0.0&type=5 "The Marketing Cloud Personalization metadata download tool extracts information from your data model and adds all necessary components as Data 360 metadata to a .zip file. The tool also builds and includes data kits for deploying the metadata to Data 360. The data model transfers the data using two data stream bundles–one for a web bundle data streams and another for profile bundle data streams.")
- [Download the Marketing Cloud Personalization Data Model and Data 360 Data Kit](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_download_data.htm&release=264.0.0&type=5 "Use the Marketing Cloud Personalization data model download tool to generate a .zip file containing the Marketing Cloud Personalization data model as Data 360 metadata. This tool also generates a data kit with Data 360 objects and setup infrastructure.")
- [Deploy the Data Model Data Kit to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_deploy_data_kit.htm&release=264.0.0&type=5 "After uploading the data model zip file, you can deploy the contained data kit to Data 360.")
- [Get Started with Marketing Cloud Next for Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_pers_learning_map.htm&release=264.0.0&type=5 "Use your Marketing Cloud Personalization data in Data 360 to create and deploy personalized content using Salesforce Personalization.")