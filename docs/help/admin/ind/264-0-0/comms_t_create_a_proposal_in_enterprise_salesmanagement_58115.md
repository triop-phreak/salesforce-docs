---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbb53debd13cca2bef36ae50b476341e110255247e053b2941a06d7b515de3eb
title: Create a Proposal in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_proposal_in_enterprise_salesmanagement_58115.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_proposal_in_enterprise_salesmanagement_58115.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9498e559494d8e5349c5b56eac052118cf0c3151f8da2c0c9dc08ed774408b77
description: As you work on your enterprise quote, create a proposal to send to the customer for approval before you create an order. Use the Vlocity Document Template to create an manage your proposal templates.
products:
  - Communications
release: "264"
---
# Create a Proposal in Enterprise Sales Management (Managed Package)

As you work on your enterprise quote, create a proposal to send to the customer for approval before you create an order. Use the Vlocity Document Template to create an manage your proposal templates.

After you have updated the templates as per your requirements, use these templates to generate proposals from Enterprise Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. In the App Launcher, go to All Items and click **Vlocity Document Template**.
    
    The following templates are available:
    
    - B2BExpressProposalGroupDetailed
    - B2BExpressProposalGroupSummary
    - B2BExpressProposalMemberDetailed
    - B2BExpressProposalMemberSummary
2. Click each template in turn, and then click **Download Word** to download the template.
3. Edit each template as required.
4. To upload the revised template, go to the template details page, and click **Create New Version**.
5. Click **Replace File** and select the file that you want to upload.
6. Click **Activate** to activate the updated template.
7. To use a different template for your proposals, update the TemplateConfigData Integration Procedure.
    1. Go to the App Launcher and enter Integration.
    2. Click **Integration Procedures**.
    3. Expand **b2bExpress/TemplateConfigData** and click the active Integration Procedure.
    4. To edit the Integration Procedure, click **Deactivate Version**, or to create a new version of the Integration Procedure, click **Create Version**.
    5. Click the **TemplateConfigDataSource** element.
    6. Click **Edit as JSON**.
    7. In the `TemplateConfigDataSource` node in the JSON, for each template, update the value of the `VlocityDocumentTemplate` key as required.
    8. Click **Save**.
    9. Click **Activate Version** to activate the updated Integration Procedure.
8. Generate a proposal from an enterprise quote:
    1. On the enterprise quote page, from the overflow menu at the top, select **Create Proposal**.
    2. Select if you want to generate a summary proposal or a detailed proposal.
    3. Select if you want the proposal to be aggregated by members or groups. Click **Next**.
    4. Download the document to view it.
    5. When you are done, click **Done**.