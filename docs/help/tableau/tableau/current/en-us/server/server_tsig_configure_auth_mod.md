---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1f4ddf8a700713790c5ba7918a03da82ddb8dca275b55eae44f30bfe9c9d51e
title: Configure Authentication Module with Independent Gateway
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server_tsig_configure_auth_mod.md
canonical_url: https://help.tableau.com/current/server/en-us/server_tsig_configure_auth_mod.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 888383a7623ba2146d9bb70e9c75b6458dbf7f0593dd9a6dc2ac45b6987a9f1d
description: Configure a custom authentication module with Independent Gateway.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Configure Authentication Module with Independent Gateway

A common security practice is to allow only authenticated requests to pass through the inner firewall of the DMZ servers. The Independent Gateway supports the traditional Tableau Server authentication methods, but it also includes configuration properties that allow integrating an Apache httpd loadable module for custom authentication.

For example, by configuring SAML on Tableau Server and configuring a custom authentication module, you can require all users to authenticate with your IdP at the Independent Gateway. Only those users who are authenticated will then be able to access Tableau Server, which can then authenticate and authorize user access.

For a more detailed explanation of this authentication scheme, see [Pre-authentication with an AuthN module](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_part5.htm#preauthentication-with-an-authn-module) in the Enterprise Deployment Guide.

To configure the authentication module, you must complete the following steps:  

1. Generate authentication module configuration files. When setup is complete, each module and its configuration directives will be treated as Include options making the included files logically part of the overall httpd configuration.
2. Copy the configuration files to each computer running Independent Gateway. All files must be copied to the same locations on each Independent Gateway computer. Each file maps to a configuration property that is managed by Tableau Server.
3. Set the configuration properties with the `tsm configuration set` command on Tableau Server.

Do not edit the httpd configuration file (httpd.conf) on the Independent Gateway, since Independent Gateway includes logic to update httpd configuration based on changes made with TSM commands on Tableau Server.

## Example authentication module configuration

For an end-to-end authentication module configuration example, see [Example authentication configuration: SAML with external IdP](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_part5.htm#example-authentication-configuration-saml-with-external-idp) in the Enterprise Deployment Guide. The example describes how to setup and configure SAML with Okta IdP and Mellon authentication module for a Tableau Server on Linux deployment running in AWS. Although the example describes the process for Linux, the configuration example is also useful for Tableau Server on Windows.

## Configuration properties

The following table describes the various configuration files that you may reference. Each file maps to a configuration property that is set onTableau Server. Use forward slashes in the path, even on Windows (Apache httpd convention.) You only need to define the properties necessary to formulate your custom authentication configuration. Skip any configuration properties that are not needed.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 40%;">
                    <col style="width: 60%;">
                    </colgroup><tbody>
                        <tr>
                            <th>Configuration property</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_module_block</td>
                            <td>Appears at the end of the set of normally loaded Apache httpd modules. The intent is that the file includes one or more<code> LoadModule</code> directives. The modules themselves should be identified with full paths.</td>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_global_block</td>
                            <td>Appears after all of the <code>LoadModule</code> references and before most other Apache httpd directives. The intent is to provide a place for any configuration directives needed by the custom module.</td>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_globalbottom_block</td>
                            <td>Appears at the very bottom of the configuration file, again at the global level. The intent is to provide a place for any configuration directives needed by the custom module that must specifically come after various other directives. (You are unlikely to need this.)</td>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_location_block</td>
                            <td>Appears inside a <code>&lt;Location "/"&gt;</code> block, covering all URL paths.</td>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_directory_block</td>
                            <td>This appears inside a <code>&lt;Directory "/"&gt;</code> block, covering all paths to files served by the Independent Gateway. (You are unlikely to need this. Most files served by Independent Gateway are non-sensitive static assets, like images and JavaScript files.)</td>
                        </tr>
                        <tr>
                            <td>gateway.tsig.authn_virtualhost_block</td>
                            <td>
                                <p>Appears inside one or two  <code>&lt;VirtualHost&gt; </code>blocks: one for TLS (if enabled) and one for non-TLS. If configured, the same file is included in both places. If you need to distinguish the two cases, you can use the standard Apache httpd HTTPS environment variable.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## The `<Location "/tsighk">` block

In addition to the expected `<Location "/">` block for normal request traffic, there is also a `<Location "/tsighk">` block used to service internal Independent Gateway housekeeping (HK) requests. These HK requests have their own authentication guards and will not work with typical custom SSO solutions.

You may need to explicitly exclude your custom module from attempting authentication for the HK URL path.

To determine whether you need to exclude your module, first configure the module. Then look for HK requests in the Independent Gateway access log. You should see at least a status check once or twice a minute. If those requests are receiving a 200 response code, things are probably OK. On the other hand, if those requests receive a 3xx response code (redirecting to your custom authentication provider), then you need to do something about it.

Possible solutions include:

- The `<Location "/tsighk">` block contains the directive `AuthType None`, and that may be sufficient.
- The Independent Gateway httpd.conf has the standard Apache httpd directive `[ProxyPreserveHost](https://httpd.apache.org/docs/2.4/mod/mod_proxy.html#proxypreservehost) On`. If there is an unusual circumstance that requires it to be Off or some other value, that value can be set with the TSM configuration item `gateway.tsig.proxypreservehost`.
- You might need some module-specific directives to disable your authentication module for `<Location "/tsighk">`. You can't directly modify that block in the httpd.conf file. Instead, you can make another `<Location "/tsighk">` block in your `gateway.tsig.authn_global_block` file and let Apache httpd logically merge them. For example, some versions of mod\_auth\_mellon, a popular open source authentication module, requires `MellonEnable Off` for sections where it doesn't apply, even if `AuthType None` is set in those sections.
- When creating an additional `<Location "/tsighk">` section, as described in the previous bullet, you may find that the order of appearance of the various sections in the httpd.conf file makes a difference in how they affect each other. The standard `<Location "/tsighk">` section appears before the standard `<Location "/">` section. If your experimentation shows that some different order is needed, you might have to define another `<Location "/">` section in your `gateway.tsig.authn_global_block` block in addition to another `<Location "/tsighk">` section, in which case you might not need anything in a `gateway.tsig.authn_location_block` block.

## Troubleshoot custom authentication module configuration

A handy way to understand how the Independent Gateway will compose the httpd.conf file is to set the TSM configuration items with values that point to empty files on your Independent Gateway computers. (The files must exist, but they can be empty.) You can then look at the Independent Gateway's httpd.conf file to get a concrete understanding of where the `Include` directives for the various configuration files will actually appear.

Configuration problems in the Independent Gateway httpd.conf can result in the `tsig-httpd` service being unable to start. Other configuration problems may interfere with receiving configuration updates from the Independent Gateway companion service on the Tableau Server cluster. One way to recover, after you've fixed whatever caused the problem, is to copy `TSIG_DATA/config/httpd.conf.stub` to `TSIG_DATA/config/httpd.conf`, and then restart the `tsig-httpd` service.

For more troubleshooting tips, see [Troubleshooting Tableau Server Independent Gateway](https://help.tableau.com/current/guides/enterprise-deployment/en-us/edg_part7.htm#troubleshooting-tableau-server-independent-gateway) in the Enterprise Deployment Guide (EDG). The EDG provides example deployment of Tableau Server on Linux. The troubleshooting steps are useful for Windows or Linux versions of Tableau Server.