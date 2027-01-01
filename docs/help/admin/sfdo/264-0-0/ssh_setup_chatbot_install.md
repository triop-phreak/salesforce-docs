---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b297a8492f596e995b573d218c2da173b97ec663307f75da3db6aa45ee102cc
title: Install the Student Success Chatbot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ssh_setup_chatbot_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8360c663f0b19e6c7c3fda3f1601bf71cf53dfc0953733c289a3b2c79e939631
description: Understand the operational requirements, prerequisites, and how to install the Student Success Chatbot.
products:
  - Nonprofit
  - Education
release: "264"
---
# Install the Student Success Chatbot

Understand the operational requirements, prerequisites, and how to install the Student Success Chatbot.

- **[Operational Requirements for the Chatbot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_install.htm&release=264.0.0&type=5)**  
    The Student Success chatbot is an optional Einstein Bot template (not a Salesforce app). To use Einstein Bots in your org, make sure that you have the correct licensing requirements.
- **[Installation Prerequisites for the Chatbot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_install.htm&release=264.0.0&type=5)**  
    Before you install Student Success Chatbot, complete these prerequisites.
- **[Install the Chatbot](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_chatbot_install.htm&release=264.0.0&type=5)**  
    After you've addressed the installation prerequisites, you're ready to install the Student Success Chatbot.

## Operational Requirements for the Chatbot

The Student Success chatbot is an optional Einstein Bot template (not a Salesforce app). To use Einstein Bots in your org, make sure that you have the correct licensing requirements.

See [Einstein Bots Requirements](https://help.salesforce.com/s/articleview?id=service.bots_service_requirements.htm&type=5) in Salesforce Help.

## Installation Prerequisites for the Chatbot

Before you install Student Success Chatbot, complete these prerequisites.

1. Install Student Success Hub.
    
    Student Success Hub is a paid product. Student Success Chatbot requires a Student Success Hub org that is licensed and configured for student users with either a Customer Community Plus license or a Customer Community Plus Login license. For more information, see [Install Student Success Hub for Higher Education](https://help.salesforce.com/s/articleView?id=sfdo.ssh_setup_install_hed.htm&release=264.0.0&type=5 "Learn how to install Student Success Hub for a higher ed org, including the core managed packages and required unmanaged metadata.").
2. Install Digital Engagement.
    
    Digital Engagement is a paid product. For detailed information, including installation prerequisites, see [Set Up Digital Engagement](https://help.salesforce.com/s/articleview?id=service.mfs_appointment_assistant_set_up_digital_engagement.htm&type=5) and [Set Up Messaging Channels](https://help.salesforce.com/s/articleview?id=sf.livemessage_setup.htm&type=5) in Salesforce Help.
3. Enable Einstein Bots.
    
    From Setup, search for and then select **Einstein Bots**. Then turn on Einstein Bots.
4. Verify that your Salesforce org has at least one Messaging or Chat User feature license.
    
    From Setup, search for and then select **Company Information**. Look in the Feature Licenses related list.

## Install the Chatbot

After you've addressed the installation prerequisites, you're ready to install the Student Success Chatbot.

Coordinate with your Salesforce Account Executive to make sure that you meet all the installation criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-student_success_hub-264-0-0-production-enus/82c1e9ca-8542-4491-9150-e90158b032b9/images/icon_note.png)

Note

The Student Success Chatbot deploys unmanaged metadata, so it doesn't appear in the list of Installed Packages in Setup, and you don't receive automatic pushes for new versions.

Install the Student Success Chatbot metadata only once. Any customizations that you make are overwritten if you install again. Don't install to a live production environment. Instead, deploy the chatbot to a new sandbox environment, customize configurations for your institution, and then migrate to production.

1. Go to the [Student Success Chatbot installer page](https://install.salesforce.org/products/student-success-chatbot/latest).
2. Log in to the correct Salesforce org.
3. Wait for the installer to retrieve information about your org.
4. Click **Install**.

The installation process can take some time to complete.