---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7bfd601dac9d0e201d54e8380234a6df01ffc5cf5c07354eaa24fd5712addc
title: Enable Error Logging for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_ip_enable_error_logging_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_ip_enable_error_logging_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a75df645420478902e0c069e6e7923d1ab6e6911f10342a2249fa3e25680eda2
description: Enable error logging to capture detailed information about failed Integration Procedure steps. Omnistudio writes all Integration Procedure errors to the OmniComponentErrorLog sObject records.
products:
  - Omnistudio
release: "264"
---
# Enable Error Logging for Integration Procedures

Enable error logging to capture detailed information about failed Integration Procedure steps. Omnistudio writes all Integration Procedure errors to the OmniComponentErrorLog sObject records.

1. To enable error logging for Integration Procedures, create an Omni Interaction Configuration setting.
    
    1. From Setup, enter Omni Interaction Configuration in the Quick Find box, and then select `Omni Interaction Configuration`.
    2. Click **New Omni Interaction Configuration**.
    3. For label and name, enter `ErrorLoggingEnabled` without space and without changing the case.
    4. Enter true as the value.
    5. Save your changes.
    
    The error details and response for a failed step are sent to the Input field on the `OmniComponentErrorLog` sObject record. The error message is sent to the ErrorMessage field. You can also send custom error messages to the ErrorMessage field on the `OmniComponentErrorLog` sObject.
2. View detailed information about failed Integration Procedure steps in the `OmniComponentErrorLog` sObject records:
    1. From Setup, find Users, and then select **Profiles**.
    2. Select a profile.
    3. In Tab Settings, set Omni Component Error Logs to **Default On**.
    4. From the App Launcher, select **Omni Component Error Logs**.