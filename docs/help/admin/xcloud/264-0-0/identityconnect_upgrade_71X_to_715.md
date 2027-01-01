---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc94caf5b2e379d1e24420992de3bd13685c74cf5edf78d94afecda3a7ba7ef8
title: Upgrade from Identity Connect 7.1.X to Identity Connect 7.1.6
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identityconnect_upgrade_71X_to_715.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identityconnect_upgrade_71X_to_715.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d914af4ac19fd8b046a74e74ca6a81920c170b042be4807420a841fac095f57f
description: For the latest security enhancements, upgrade from earlier releases of Identity Connect 7.1 to Identity Connect 7.1.6 on Windows or Linux.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Upgrade from Identity Connect 7.1.X to Identity Connect 7.1.6

For the latest security enhancements, upgrade from earlier releases of Identity Connect 7.1 to Identity Connect 7.1.6 on Windows or Linux.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. <strong>Developer</strong> Edition includes 10 Identity Connect permission set licenses.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Identity Connect, and then select **Identity Connect**.
2. Download and unzip Identity Connect 7.1.6.
3. Stop the Identity Connect 7.1.X instance. On Windows, use the standard Windows utility or type `-> shutdown`. For Bash, use `path/to/salesforceIdConnect-3/shutdown.sh`.
4. Copy these configuration files from the conf directory of the extracted Identity Connect 7.1.6 installation to the conf directory of your Identity Connect 7.1.X installation.
    
    - authentication.json
    - managed.json
    - repo.jdbc.json
    - internal.jsonrepo.init.json
    - jetty.xml
    
    ```
    cp /path/to/salesforceIdConnect-715/conf/managed.json /path/to/salesforceIdConnect-7/conf/
    ```
5. Replace the Identity Connect 7.1.6 conf directory with the Identity Connect 7.1.X conf directory.
    
    ```
    cp -r /path/to/salesforceIdConnect-71X/conf /path/to/salesforceIdConnect-715/
    ```
    
    Your Identity Connect 7.1.X configuration is now copied to your new Identity Connect 7.1.6 instance, with new versions of the required configuration files.
6. Copy the security files from your Identity Connect 7.1.X installation to your Identity Connect 7.1.6 installation.
    
    ```
    cp -r /path/to/salesforceIdConnect-71X/security /path/to/salesforceIdConnect-715/
    ```
7. Copy the startup configuration from your Identity Connect 7.1.X installation to your Identity Connect 7.1.6 installation.
    
    ```
    cp -r /path/to/salesforceIdConnect-71X/resolver /path/to/salesforceIdConnect-715/
    ```
8. Copy the data from your Identity Connect 7.1.X installation to your Identity Connect 7.1.6 installation.
    
    ```
    cp -r /path/to/salesforceIdConnect-71X/db /path/to/salesforceIdConnect-715/
    ```
9. Start up Identity Connect 7.1.6. You can start Identity Connect as a Windows service, or use one of these commands.
    1. For PowerShell, use `\path\to\salesforceIdConnect-715\startup.bat`.
    2. For Bash, use `/path/to/salesforceIdConnect-715/startup.sh`.