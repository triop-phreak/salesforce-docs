---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b01fec1e045f7bbd6a838c4753459ecbfc14fe533351686012fdada748353be9
title: Verify the Local Security Policy
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/runas_security.md
canonical_url: https://help.tableau.com/current/server/en-gb/runas_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b849ce0a5cfebdf864ab02b0426b8c8503fa8402452458d869626924309763b7
description: Verify the local security policy for the Run As service account.
---
[Skip to main content](#main-content)

# Verify the Local Security Policy

After you specify a Run As service account in Tableau Services Manager (as described in the topic, [Change the Run As Service Account](https://help.tableau.com/current/server/en-gb/runas_acct.htm)), TSM will update the local security policy on the computer running Tableau Server. TSM will update the local security policy to give "log on as a service" and "log on locally" permissions to the Run As service account. This elevated policy is required because the Run As service account is used as the security context for the Tableau Server Application Manager service (tabsvc).

**Note:** If the Run As service account that you specify in TSM is a member of the local administrators or a domain administrator, then TSM may not update the local security policy. Updating the Run As service account with an account that is a member of local administrators or domain administrators is not a good security practice. We recommend using a domain User account for the Run As service account.

In some cases, you may need to manually set security policy for your Run As service account. For example, some organisations run Windows Group Policy that remove "Log on as a service" or "Allow log on locally" rights that have been set on user accounts. Or an organisation may run a policy that creates a permission conflict by specifying "Deny log on as a service." If your organisation does this, then you will need to disable or edit such Group Policies so that your Run As service account is not affected. For details on best practices when creating a Run As service account, see [Creating the Run As service account](https://help.tableau.com/current/server/en-gb/runas_acct.htm#best).

The following procedure describes how to configure security policies, **Log on as a service** and **Allow log on locally**, manually. You can also use the procedure below to verify that your Run As service account is appropriately configured with local security policy rights. For example, you should verify that the Run As service account is not specified on the **Deny log on as a service** policy.

If you are running a distributed installation, then configuration must be the same across the initial and all additional nodes.

To verify or update the local security policy:

1. Select Start > Control Panel > Administrative Tools > Local Security Policy.
2. In Local Security Policy, open **Local Policies**, select **User Rights Assignments**.
    
    **To verify or set Log on as a service policy:**
    
    1. Right-click Log on as a service policy and then click Properties.
        
        ![The Local Security Policy window with the "Log on as a service" policy highlighted.](/tableau/current/en-gb/server/en-gb/Img/runas_security.png)
    2. In **Log on as a service Properties** , click Add User or Group.
    3. Type the `<domain>\<username>` for the Tableau Server Run As service account (for example: `MYCO\tableau_server`), and click Check Names.
    4. When the account resolves correctly, it is underlined. Click OK.
    
    **To verify or set Allow log on locally policy:**
    
    1. Right-click Allow log on locally policy and then click Properties.
    2. Verify that the Run As service account is specified. If it is not, follow the procedure above to add the Run As service account.
    
    **To verify Run As service account is not specified in the Deny log on as a service policy:**
    
    1. Right-click Deny log on as a service policy, and then click Properties.
    2. In **Deny log on as a service Properties** , verify that the Run As service account is not listed. If it is, remove it. When you are finished, click OK.
3. Click OK to close the Local Security Settings windows.