---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f06895f199ff7bc268587c1f0ab807b820197cb95cd4deef0dca1d17c7178cf
title: Installation Methods for AgentExchange Solutions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-install-apps.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-install-apps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d53346984f0dd00de10472c74672f4f2ba20e09a96b2c748eedc2db4a8e52846
products:
  - AppExchange
---

# Installation Methods for AgentExchange Solutions

The easier it is for prospects to install your AgentExchange solution, the more likely it is that they become paying customers. When you create your listing in the Partner Console, you’re prompted to select an installation method. Offer the method that gives prospects the best experience.

The installation method options vary based on listing type. For managed-package listings, there are three options (1).

![A screenshot of the installation method options](https://developer.salesforce.com/docs/media/appexchange_link_solution_installation_method.png)

|Method|When to choose this method|
|------|--------------------------|
|Install from your AgentExchange listing|<ul><li>This method is required for components and recommended for apps.</li><li>If your solution is a managed package, this method provides the simplest installation experience. Customers can install your solution in their Salesforce sandbox or production environment through the AgentExchange installation sequence without your assistance.</li><li>API solutions can’t be installed directly from AgentExchange.</li></ul>|
|Install from your website|<ul><li>If your solution is a downloadable client or needs additional information to be installed, this method is the best.</li><li>After users click **Get It Now** on your listing and agree to the terms and conditions, they’re directed to your website to complete the installation process. Make sure that you provide clear download instructions and perform the required setup or configuration.</li><li>Solutions are not downloaded to a user's device. Instead, they run on the Salesforce cloud infrastructure and download to the user's workspace.</li></ul>|
|Contact you for install instructions|<ul><li>If the installation or selection process requires your assistance, you must choose this method.</li><li>After agreeing to terms and conditions, the customer is notified that you’ll be in touch shortly to help with the installation. Make sure that your company has the resources to assist potential customers.</li><li>When a customer contacts you for instructions, we generate a lead. If you select this method, you must specify where you want to receive these leads. Follow the instructions in [Enable AgentExchange Lead Collection](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-enable-lead-collection.md).</li></ul>|
|Install from a Tableau Exchange listing|<ul><li>If your solution is a Tableau Accelerator, you must use this method.</li><li>Accelerators listed on AgentExchange have corresponding listings on Tableau Exchange. AgentExchange customers who choose to install your Accelerator are redirected to the installation flow on Tableau Exchange.</li></ul>|

