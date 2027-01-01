---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fcec1beafd55629da47a9107bf9f0272972cea2fed6c5ec511cbe7cdaacff7b
title: Capping Communications for B2C Engagements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_communication_capping.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_communication_capping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72e5be2ec0d662b75e87a555d8e1ba689cd881fdaed734727bc517943ca832a1
description: Set caps on communications with B2C customers, leads, or prospects to ensure compliance with regulatory requirements, enhance the customer experience, and avoid message fatigue. Optimize your campaign spend budgets across lines of business by applying department-level thresholds. Stay compliant with regulatory requirements by avoiding unsolicited, unregulated communications to targeted entities.
products:
  - Data 360
release: "264"
---
# Capping Communications for B2C Engagements

Set caps on communications with B2C customers, leads, or prospects to ensure compliance with regulatory requirements, enhance the customer experience, and avoid message fatigue. Optimize your campaign spend budgets across lines of business by applying department-level thresholds. Stay compliant with regulatory requirements by avoiding unsolicited, unregulated communications to targeted entities.

Use the Data Cloud Communication Capping feature to configure thresholds, frequencies, and capping rules.

- **[Configure Communication Capping Parameters and Values](https://help.salesforce.com/s/articleView?id=data.c360_a_communication_capping_setup.htm&release=264.0.0&type=5)**  
    Define communication capping parameters such as channels and departments that are relevant to your organization and business strategy. You must configure the capping parameters and values before creating capping rules.
- **[Create a Communication Capping Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_communication_capping.htm&release=264.0.0&type=5)**  
    Create the communication capping configuration and associate it with a data space in Data Cloud. You can apply it to either all configured parameters or a specific subset. Each organization is limited to one active communication capping configuration.
- **[Manage a Communication Capping Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_cc_config.htm&release=264.0.0&type=5)**  
    Each organization is limited to one active communication capping configuration in Data Cloud. If you want to modify the dimensions in a communication capping configuration, create another communication capping configuration. To create another one, you must disable the active communication capping configuration.
- **[Create Communication Capping Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_create_communication_capping_rules.htm&release=264.0.0&type=5)**  
    Create capping rules to apply to the communication capping activation targets in Data Cloud. You can create a capping rule in the UI or by uploading a JSON file with the rule conditions. You can apply rules individually at each parameter level or cumulatively at the enterprise level.
- **[Create a Communication Capping Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_communication_capping_target.htm&release=264.0.0&type=5)**  
    Create a governed target for which segment membership is prioritized and filtered during activation in Data Cloud. You can set a cap for Marketing Cloud Engagement, Microsoft Azure, and SFTP targets.
- **[Map Your Communication Capping Activation Targets to Parameters](https://help.salesforce.com/s/articleView?id=data.c360_a_map_communication_capping__targets_parameters.htm&release=264.0.0&type=5)**  
    To apply communication capping to an activation target, you must map the targets to the parameters.
- **[Billing Considerations for Communication Capping](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_communication_capping.htm&release=264.0.0&type=5)**  
    Use of Communication Capping impacts the consumption of credits in these usage types.