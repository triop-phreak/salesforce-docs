---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdb3403bc0c94944431ec22058db46a3423622b0b5337523e980f73eaef29a14
title: Add Metadata to Your Student Success Hub Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_install_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f705d4d697914086c594ec6b022bc454d3268668d3234f26acd24c82c7349de9
description: Use the Installation Manager in the Student Success Hub app to add unmanaged metadata to your org.
products:
  - Nonprofit
  - Education
release: "264"
---
# Add Metadata to Your Student Success Hub Org

Use the Installation Manager in the Student Success Hub app to add unmanaged metadata to your org.

The Installation Manager on the SSH Settings page lets you deploy optional, unmanaged metadata, such as permission sets and sample reports, to your org. Use it as a starting point for your implementation and customize it for your institution.

1. In the Student Success Hub app, click ![The App Launcher icon, which is a grid of dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/student_success_hub/images/ssh_app_launcher_icon.png), and then search for and select **SSH Settings**.
2. On the SSH Settings page, select the **Installation Manager** tab.
    
    The first time that you use the Installation Manager, it asks for information about your org and requests access to it.
3. If prompted, select **K-12** or **Higher Education**, click **Continue**, and then click **Authorize**.
4. Expand a plan name.
    
    For more information about the plans, see [Student Success Hub K-12 Installation Reference](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_k12.htm&release=264.0.0&type=5 "Understand what's included in the installation plans for K-12 Student Success Hub orgs.") or [Student Success Hub Higher Ed Installation Reference](https://help.salesforce.com/s/articleView?id=sfdo.ssh_reference_install_hed.htm&release=264.0.0&type=5 "Understand what's included in the installation plans for higher ed Student Success Hub orgs.").
5. Select an option:
    
    Validate and Install
    
    Checks whether the org meets the configuration requirements for the plan to install successfully. If it does, then the installer deploys the metadata in the plan. If not, the check returns a list of errors. Resolve the errors and then try again.
    
    Validate
    
    Checks whether the org meets the configuration requirements for the plan to install successfully. If it does, then you can install the plan. If not, the check returns a list of errors. Resolve the errors and then try again.
    
    Install
    
    Deploys the metadata in the plan. You can run the installation only after passing the validation check.
    
    Review Changes
    
    See the changes that the installer applies when it deploys the metadata. You can review changes before or after installing a plan.