---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f46b9ec2bfc59b4bf23d1aefe52335f978587d279338e61b61b30b6a2f0a5ef
title: Best Practices for Using the Omnistudio Standard Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_best_practices_for_using_the_omnistudio_standard_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_best_practices_for_using_the_omnistudio_standard_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e22316165aeac0843709b3cd0bce79c4bf823c45d33b525a94b89e93675abb14
description: To troubleshoot an issue or to test new workflows, we recommend that you use a cloned Salesforce org. To directly use the standard designer in your sandbox and production environments, create a new version of your Omnistudio components and validate them in the standard designer. When you use the standard designer in your test orgs for the first time, open all Omnistudio components from the list view page.
products:
  - Omnistudio
release: "264"
---
# Best Practices for Using the Omnistudio Standard Designer

To troubleshoot an issue or to test new workflows, we recommend that you use a cloned Salesforce org. To directly use the standard designer in your sandbox and production environments, create a new version of your Omnistudio components and validate them in the standard designer. When you use the standard designer in your test orgs for the first time, open all Omnistudio components from the list view page.

## Create a Test Org by Cloning Your Org

If you have a frequently used Salesforce org, test the standard designer in a different environment by cloning your existing org. This ensures that the test environment has the same setup and data as the original org.

1. If the standard designer is enabled by default in your existing org, enable the managed package designer by turning on the Managed Package Designer setting in Omnistudio Settings.
2. Clone your existing org.
3. To enable the standard designer in the cloned org, turn off the Managed Package Designer setting.
4. Validate your workflows in the test org.
5. If the validation is successful, enable the standard designer in your existing org.

## Create New Component Versions

If you’ve activated versions of Omnistudio components, we recommend that you create a new version of the component before opening it in the standard designer. After you open a component in the standard designer, you can't edit it in the managed package designer. Create versions of Omnistudio components to track changes and maintain consistency when you switch between designers.

1. If the standard designer is enabled by default in your existing org, enable the managed package designer by turning on the Managed Package Designer setting.
2. From the list view page of the managed package designer, open the activated version of the component and create a new version.
3. Switch to the standard designer by turning off the Managed Package Designer setting.
4. From the list view page of the standard designer, open the new version of the component in the standard designer.
5. Validate the component in the standard designer.
6. Activate the component to use it in the Lightning and Experience sites.