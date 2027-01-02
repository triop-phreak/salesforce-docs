---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4c749e9dffbad4a49df29be4b88224ed064b97c26b8c55927041d9a34d8d713
title: PAM-based Authentication in RMT
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-admin-authentication-PAM.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-admin-authentication-PAM.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0751d72499a9bf142006328445a7e73cdde19162874131782d6cb62a6768f97c
description: Enable PAM-based authentication for delegated users in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# PAM-based Authentication in Tableau Resource Monitoring Tool (RMT)

Beginning with version 2025.2, PAM-based authentication for delegated users was added. This allows customers to implement custom authentication logic if needed.

Previously, RMT relied only on `su` for delegated user authentication, which could lead to inconsistencies if the underlying Linux authentication policies differed between Tableau Server and RMT. By adding support for PAM, RMT aligns with Tableau Server’s authentication flow, giving more flexibility and control.

RMT uses Local (RMT-specific passwords) or Delegated (Operating System-based credentials) authentication for user access, with delegated authentication requiring users to provide their standard network password for login. Authentication is configured on the RMT Server through its web interface or the `rmtadmin` command line tool, where users can be added or their existing authentication modes changed. Proper configuration includes ensuring the `username` is entered correctly (without domain for Delegated auth) and that the correct RMT server roles are assigned to users. For information on server roles, see [Manage Users and Authentication in Tableau Resource Monitoring Tool (RMT)](https://help.tableau.com/current/server-linux/en-gb/rmt-server-roles.htm).

## How PAM-based authentication works in RMT

When RMT authenticates a delegated user, it follows the same authentication flow as Tableau Server:

1. Custom PAM service (Tableau)
    
    RMT will first attempt to authenticate the user by using a custom PAM service named `tableau`, if present at:
    
    /etc/pam.d/tableau
    
    This allows customers to define their own authentication policies.
2. Default PAM login service
    
    If the Tableau service is not defined, RMT will fall back to using the standard PAM login service for authentication.
3. su-based authentication
    
    If both PAM attempts fail, RMT will finally attempt authentication using `su`.
    
    This is the default method of authentication in pre-2025.2 versions and continues to be valid to ensure backward compatibility with earlier RMT versions and existing environments.

## How to Enable PAM-based authentication in RMT

To use PAM-based authentication in RMT, the following prerequisites must be met:

1. 1\. Install `pamtester`
    
    RMT uses `pamtester` to perform non-interactive PAM authentication.
    
    Debian/Ubuntu:
    
    sudo apt install pamtester
    
    RHEL/CentOS:
    
    sudo yum install pamtester
2. Set permissions for `pamtester`
    
    The `pamtester` binary must be granted appropriate permissions to allow authentication:
    
    sudo chown root:root /usr/bin/pamtester  
    sudo chmod u+s /usr/bin/pamtester
    
    The `setuid` permission (`u+s`) ensures that `pamtester` can read `/etc/shadow`, which is required for most PAM modules to perform password checks.

### Implementing a Custom PAM Service (Optional)

If you wish to implement your own custom authentication logic, you can define a PAM service named `tableau`:

 `/etc/**pam.d/tableau**`