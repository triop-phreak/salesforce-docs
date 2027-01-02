---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17c53d9ca53667cf264596e8021eb9af21f51bdea9619cd2a359fa5ebfa7c3ea
title: Assign Channel Order App Permission Sets and Accept the Email Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/coa-email-service.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/coa-email-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3896d960646981080e827289c39d4cb9e572673e7a24fbf3a38c5cf3c377aeb9
products:
  - AppExchange
---

# Assign Channel Order App Permission Sets and Accept the Email Service

Assign a permission set to give team members access to the Channel Order App (COA). Accept an email service to get your org ready to sync your product catalog. Complete these tasks using the COA’s guided onboarding experience.

## Before You Begin

|User Permissions Needed| |
|-----------------------|--|
|To configure Apex email services and email service addresses:|Modify All Data|
|To assign a permission set:|Assign Permission Sets|

**tip:** Assign the COA User permission set to users who submit and manage customer orders. Assign the COA Admin User permission to users who need full access to the app’s objects and features, including the ability to set up a connection to Salesforce.

## Steps

1.  Launch the COA guided onboarding experience. If the guided onboarding experience is already open, skip these steps.

    1.  Log in to the org where the COA is installed.

    2.  Open the App Launcher.

    3.  In the search field, enter `COA Guided Onboarding`, and then select **COA Guided Onboarding**.

2.  Go to this onboarding task: Assign Permission Sets & Accept Email Service.

3.  Assign COA permission sets to team members based on their job roles.

4.  To accept the COA email service, select the checkbox.

5.  Assign the context user. You must select someone who has the COA Admin User permission set and the System Admin profile.

6.  To finalize your assignments, click **Confirm**.


