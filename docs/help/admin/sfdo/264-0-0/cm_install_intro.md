---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ae9fa40f1ff2ae37bb58100eafa9d4efd9f4da3fe996c455d9e586b42ebab9
title: Install Case Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_install_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_install_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9fd362b65203f28b5f761169f8f362ff2bd60b72f02970f724bd48c6fe7a20a
description: When you install Nonprofit Cloud Case Management, you get a managed package that contains essential metadata and custom code for Case Management functionality.
products:
  - Nonprofit
release: "264"
---
# Install Case Management

When you install Nonprofit Cloud Case Management, you get a managed package that contains essential metadata and custom code for Case Management functionality.

It's important to note that you can't modify certain components of a managed package, such as objects and fields. They're locked with limited edit access so that the managed package can be upgraded later. For details about managed and unmanaged packages, see [Understanding Packages](https://help.salesforce.com/articleview?id=sharing_apps.htm) in Salesforce Help.

- **[Before You Install Case Management](https://help.salesforce.com/s/articleView?id=sfdo.cm_install_intro.htm&release=264.0.0&type=5)**  
    Learn about installation prerequisites for Case Management.
- **[Install Case Management](https://help.salesforce.com/s/articleView?id=sfdo.cm_install_intro.htm&release=264.0.0&type=5)**  
    Learn how to install Case Management in your org.

## Before You Install Case Management

Learn about installation prerequisites for Case Management.

Before you install Case Management, make sure you have:

- Purchased a license for Nonprofit Cloud Case Management, which also give you access to Action Plan licenses. To verify your licenses, click **Setup** and enter Company Information in the Quick Find box, then click **Company Information**. Under Permission Set Licenses, confirm that you have active licenses for Nonprofit Cloud Case Management and Action Plans. You won't be able to install Case Management without these licenses. [Manage your subscriptions](https://www.salesforce.com/campaign/your-account/).
- Set up an Enterprise or Unlimited Edition org with one of the following licenses: Sales Cloud, Service Cloud, or a Restricted Use License for Service Cloud. If you don’t have a Salesforce org, you can sign up for an [NPSP trial](https://www.salesforce.org/trial/npsp/).
- Enabled Lightning Experience in your org. See [Lightning Experience Resources](https://help.salesforce.com/s/articleview?id=sf.lex_welcome_to_lex.htm). Case Management is not compatible with Salesforce Classic.
- Enabled My Domain in your org. See [My Domain](https://help.salesforce.com/articleview?id=domain_name_overview.htm) in Salesforce Help.

After you confirm that you have these prerequisites, continue to the next section to install Case Management.

## Install Case Management

Learn how to install Case Management in your org.

Salesforce recommends installing in a Sandbox environment or a Developer org before installing into a Production org. For more information, see [Create a Sandbox](https://help.salesforce.com/articleview?id=data_sandbox_create.htm&type=5) in Salesforce Help.

1. Log out of all other Salesforce orgs. You may want to use an incognito window to ensure you install in the correct org.
2. Go to the [Nonprofit Cloud Case Management](https://install.salesforce.org/products/case-management) installer page.
3. Click **Install Nonprofit Cloud Case Management - View Details**.
4. Click **Log In to Start Pre-Install Validation**, then select **Production or Developer Org** or **Sandbox or Scratch Org**.
5. Log in to the org.
6. Click **Allow**.
7. Click **Install**. You'll see a confirmation when Case Management installs successfully.
8. Click **View Org** to access your new org.
9. Complete all the steps in [Post-Installation Required Tasks](https://help.salesforce.com/s/articleView?id=sfdo.cm_post_install_req_tasks.htm&release=264.0.0&type=5 "Grant access to Case Management managed package users and assign page layouts.").