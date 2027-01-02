---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e587a6c583376ab89686199090e1f0ef2218ab125dbe7d1b7d44dfbaac49ceeb
title: External Identity Store Configuration Reference
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/ldap_config.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/ldap_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36789805ecf5651efdf6de5e6468b4ce67cf4edb642432cc3fb706e028e2b951
description: Reference for configuring an external LDAP identity store for Tableau Server.
---
[Skip to main content](#main-content)

# External Identity Store Configuration Reference

Tableau Server supports connecting to an external directory using LDAP. In this scenario, Tableau Server imports users from the external LDAP directory into the Tableau Server repository as system users.

This topic provides a description of all LDAP-related configuration options Tableau Server supports. If you are connecting to Active Directory, we strongly recommend that you automatically configure the LDAP connection with Tableau Server as part of Setup, rather than configuring the connection manually. See [Configure Initial Node Settings](https://help.tableau.com/current/server-linux/en-us/config_general.htm).

The options listed in this reference can be used for any LDAP-compliant directory. If you do not have experience configuring LDAP, then work with your directory administrator, or with an LDAP expert.

This is a reference topic. For more information about how Tableau Server stores and manages users, start with [Identity Store](https://help.tableau.com/current/server-linux/en-us/plan_identity_store.htm).

## Configuration methods

Configuration parameters that enable Tableau Server to connect to your LDAP directory are stored in .yml files. These files are managed and synchronized by various services in Tableau Server. Updating the .yml files must be done using a Tableau Services Manager (TSM) interface.

Do not attempt to update .yml files directly with a text editor. TSM must manage all updates for proper operation.

The .yml configuration files are composed of key-value pairs. For example, the key, `wgserver.domain.username`, takes a username as a value. This key defines the username that will be used to authenticate to the LDAP directory during the bind operation.

There are four different TSM methods that can set yml key values. The four methods are described here, using the `wgserver.domain.username` key as an example to illustrate the different methods:

- configKey key-value pairs—You can update a .yml configuration file key by updating the `wgserver.domain.username` key running [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm), or by including the key in a JSON configuration file under a configKey entity. See [Configuration File Example](https://help.tableau.com/current/server-linux/en-us/config_file_example.htm).
    
    The configKey key-value pairs in a JSON configuration file are the same as those used for `tsm configuration set` but they are set differently. This topic refers to both of these methods as _configKey_.
    
    Unlike when using configEntities and native tsm commands that are described below, configKey input is not validated. When you set an option with a configKey, the value that you enter is copied as a literal string to the underlying .yml configuration files. For example, for a key where `true` or `false` are the valid inputs, when you configure the key using a configKey key-value pair, you can enter an arbitrary string value and it will be saved for the key. In such cases, invalid values will undoubtedly lead to LDAP configuration errors.
    
    We recommend using configKeys only when no option exists to set the configuration with the other three options listed below (configEntities, a native tsm command, or the TSM Web UI). When using configKeys be sure to double-check your values and be sure to mind case-sensitivity.
- configEntities JSON—You can update a .yml configuration file by passing the `username` option in a _configEntities_ JSON.
    
    When you configure a value using configEntities options in a JSON file, the values are validated before they are saved. Values are case-sensitive. For details on how to configure a value using configEntities, see the [identityStore Entity](https://help.tableau.com/current/server-linux/en-us/entity_identity_store.htm) example. The JSON file is imported with the [tsm settings import](https://help.tableau.com/current/server-linux/en-us/cli_settings_tsm.htm#TSMSet) command. The options available for configEntities are a subset of all the .yml key-value pairs.
    
    Validation means that the import command will only succeed if all the values in the JSON file are valid data types. For example, if you enter `no` for a value that only accepts `true` or `false`, then you will receive an error and the configuration is not imported.
    
    You can only import JSON configuration files only as part of the initial configuration. If you need to make LDAP changes after you have imported the JSON configuration file and initialized Tableau Server, do not attempt to re-import the JSON file. Instead, make individual key changes with native tsm commands if available, or using configKeys and `tsm configuration set`.
- Native tsm commands—You can update a .yml configuration file by passing the `ldapuser` option with the _native tsm command_ `[tsm user-identity-store](https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm)`. As with configEntities, values that you enter with the native tsm command are validated before they are saved.
    
    Not all key-value pairs in a .yml file can be set using native tsm commands.
- TSM GUI—You can set configuration values during Setup, using the TSM GUI. If you are connecting to Active Directory, and configure the Tableau identity store during Setup, with the GUI, then you are prompted for an account with AD read access. The `wgserver.domain.username` key is set when you enter credentials.
    
    This scenario only works if you are connecting to Active Directory. Tableau Server does not support arbitrary LDAP configuration as part of the GUI Setup process.

Consider using the [Tableau Identity Store Configuration Tool](https://tagyoureit.github.io/tableau-identitystore-config-tool/) to generate your LDAP json configuration file. The Tableau Identity Store Configuration Tool will also generate a list of key/value pairs that you can set by running [tsm configuration set Options](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm). The tool itself is not supported by Tableau. However, using a JSON file created by the tool instead of creating a file manually does not change the supported status of your server.

## Configuring Active Directory

If you are configuring Tableau Server to use Active Directory, we recommend using the TSM Web UI during installation. The TSM Web UI is optimized to configure Tableau Server for Active Directory with the minimum necessary input. See [Configure Initial Node Settings](https://help.tableau.com/current/server-linux/en-us/config_general.htm).

## Configuration reference table

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 15%;">
                    <col style="width: 15%;">
                    <col style="width: 20%;">
                    <col style="width: 10%;">
                    <col style="width: 161px;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>configEntities option</p>
                                <p>(Options are case sensitive)</p>
                            </th>
                            <th>Native tsm command</th>
                            <th>
                                <p>configKey</p>
                                <p>(Used with tsm configuration set command or in the configKeys section of a JSON&nbsp;file)</p>
                            </th>
                            <th>Scenario</th>
                            <th>
                                <p>Notes</p>
                            </th>
                        </tr>
                        <tr>
                            <td>type</td>
                            <td>N/A</td>
                            <td>wgserver.authenticate</td>
                            <td>AD, LDAP, Local</td>
                            <td>
                        Where you want to store user identity information. Values: <code>local</code> or <code>activedirectory</code>. 
                        <p>If you want to connect to any LDAP server, enter <code>activedirectory</code>.</p></td>
                        </tr>
                        <tr>
                            <td>sslPort</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ssl_port</td>
                            <td>AD, LDAP</td>
                            <td>Use this option to specify the secure port of the LDAP server. We recommend secure LDAP for simple bind. LDAPS is usually port 636.</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.starttls.enabled</td>
                            <td>AD, LDAP</td>
                            <td>
                                <p>Values:&nbsp;<code>true</code> or <code>false</code>. </p>
                                <p>Beginning with version 2021.2, this key is set to <code>true</code> by default when Tableau Server is configured to connect to Active Directory. As a result, simple bind to LDAP&nbsp;directory is encrypted when a valid SSL/TLS&nbsp;certificate is present in the Tableau key store. For more information, see <a href="https://help.tableau.com/current/server-linux/en-us/config_encrypt_ldap.htm" class="xref">Configure Encrypted Channel to LDAP External Identity Store</a>. </p>
                                <p>This key is set to <code>false</code> by default when Tableau Server is configured to connect to a an arbitrary (but not Active Directory) LDAP&nbsp;server.</p>
                                <p>This key was introduced (but not set) in version 2021.1.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>port</td>
                            <td>N/A</td>
                            <td>wgserver.domain.port</td>
                            <td>AD, LDAP</td>
                            <td>Use this option to specify the non-secure port of the LDAP server. Plaintext is usually 389.</td>
                        </tr>
                        <tr>
                            <td>domain</td>
                            <td>domain</td>
                            <td>wgserver.domain.default</td>
                            <td>AD</td>
                            <td>
                        In Active Directory environments, specify the domain where Tableau Server is installed, for example, "example.lan".
                        <p>For non-AD&nbsp;LDAP: the string you enter for this value is displayed in the "Domain"&nbsp;column of user management tools. You can enter an arbitrary string, but the key cannot be blank.</p><p>This key is redundant with wgserver.domain.fqdn. The values for both keys must be the same. </p><p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p></td>
                        </tr>
                        <tr>
                            <td>username</td>
                            <td>ldapusername</td>
                            <td>wgserver.domain.username</td>
                            <td>AD, LDAP</td>
                            <td>
                        The user name that you want to use to connect to the directory service. 
                        <p>The account that you specify must have permission to query the directory service.</p><p>For Active Directory, enter the username, for example,  <code>jsmith</code>.</p><p>For LDAP servers, enter the distinguished name (DN) of the user that you want to use to connect. For example,  <code>"cn=jsmith,dc=example,dc=lan"</code>.</p><p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p></td>
                        </tr>
                        <tr>
                            <td>password</td>
                            <td>ldappassword</td>
                            <td>wgserver.domain.password</td>
                            <td>AD, LDAP</td>
                            <td>
                        The password of the user account that you will use to connect to the LDAP server.
                        <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p></td>
                        </tr>
                        <tr>
                            <td>directoryServiceType</td>
                            <td>N/A</td>
                            <td>wgserver.domain.directoryservice.type</td>
                            <td>AD, LDAP</td>
                            <td>
                        The type of LDAP directory service that you want to connect to. Values:<code>activedirectory</code> or <code>openldap</code>.
                    </td>
                        </tr>
                        <tr>
                            <td>kerberosPrincipal</td>
                            <td>kerbprincipal</td>
                            <td>wgserver.domain.ldap.principal
					</td>
                            <td>AD, LDAP</td>
                            <td>
                        The service principal name for Tableau Server on the host machine.  The keytab must have permission for this principal. Do not use the existing system keytab at <code>/etc/krb5.keytab</code>.  Rather, we recommend that you register a new service principal name. To see principals in a given keytab, run the <code>klist -k</code> command. See <a href="https://help.tableau.com/current/server-linux/en-us/kerberos_keytab.htm" class="xref">Understanding Keytab Requirements</a>.
                        <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p></td>
                        </tr>
                        <tr>
                            <td>hostname</td>
                            <td>hostname</td>
                            <td>wgserver.domain.ldap.hostname</td>
                            <td>AD, LDAP</td>
                            <td>
                        The hostname of the LDAP server. You can enter a hostname or an IP address for this value. The host that you specify here will be used for user/group queries on the primary domain. In the case where user/group queries are in other domains, Tableau Server will query DNS to identify the appropriate domain controller.
                        <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p></td>
                        </tr>
                        <tr>
                            <td>membersRetrievalPageSize</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.members.retrieval.page.size</td>
                            <td>AD, LDAP</td>
                            <td>
                                <p>This option determines the maximum number of results returned by an LDAP&nbsp;query. </p>
                                <p>For example, consider a scenario where  Tableau Server is importing an LDAP group that contains 50,000 users. Attempting to import such a large number of users in a single operation is not a best practice. When this option is set to 1500, Tableau Server imports the first 1500 users in the first response. After those users are processed, Tableau Server requests the next 1500 users from the LDAP&nbsp;server, and so forth. </p>
                                <p>We recommend that you modify this option only to accommodate the requirements of your LDAP&nbsp;server. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.connectionpool.enabled</td>
                            <td>AD, LDAP</td>
                            <td> When this options is set to <code>true</code>, Tableau Server will attempt to reuse the same connection when sending queries to the LDAP server. This behavior decreases the overhead of having to re-authenticate with the LDAP server on each new request. Connection pooling only works with simple bind and TSL/SSL bind connections. Connection pooling is not supported for GSSAPI bind connections. </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.accept_list </td>
                            <td>AD</td>
                            <td>
                        Allows connection from Tableau Server to secondary Active Directory domains. A secondary domain is one that Tableau Server connects to for user synchronization, but is a domain where Tableau Server is not installed. To ensure that Tableau Server can connect to other Active Directory domains, you must specify the trusted domains  by setting the <code>wgserver.domain.accept_list</code> option with TSM. For more information, see <a href="https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist" class="xref">wgserver.domain.accept_list</a>.
						
                    </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>
                                <p>wgserver.domain.whitelist </p>
                            </td>
                            <td>AD</td>
                            <td>
                                <p> <strong>Important:</strong>&nbsp;Deprecated as of version 2020.4.0. Use wgserver.domain.accept_list instead.</p>
                                <p>Allows connection from Tableau Server to secondary Active Directory domains. A secondary domain is one that Tableau Server connects to for user synchronization, but is a domain where Tableau Server is not installed. To ensure that Tableau Server can connect to other Active Directory domains, you must specify the trusted domains  by setting the <code>wgserver.domain.whitelist</code> option with TSM. For more information, see <a href="https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#wgserver-domain" class="xref">wgserver.domain.whitelist </a>.
						</p>
                            </td>
                        </tr>
                        <tr>
                            <td>kerberosConfig</td>
                            <td>
                                <p>kerbconfig</p>
                            </td>
                            <td>No direct mapping</td>
                            <td>AD, LDAP</td>
                            <td>
                                <p>The path to the Kerberos configuration file on the local computer. If you are installing into Active Directory, we don't recommend using the existing Kerberos configuration file or keytab file that may already be on the domain-joined computer. See <a href="https://help.tableau.com/current/server-linux/en-us/plan_identity_store.htm" class="xref">Identity Store</a></p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>kerberosKeytab</td>
                            <td>kerbkeytab</td>
                            <td>No direct mapping</td>
                            <td>AD, LDAP</td>
                            <td>
                                <p>The path to the Kerberos keytab file on the local computer. It is recommended that you create a keytab file with keys specifically for Tableau Server service and that you do not share the keytab file with other applications on the computer. For example, on Linux, you might place the keytab file in the <code class="highlighter-rouge">/var/opt/tableau/keytab</code> directory.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>nickname</td>
                            <td>N/A</td>
                            <td>wgserver.domain.nickname</td>
                            <td>AD, LDAP</td>
                            <td>
                                <p> The nickname of the domain. This is also referred to as the NetBIOS name in Windows/Active Directory environments. 
						The <code>nickname</code> option is required for all LDAP&nbsp;entities. The value cannot be null. If your organization does not require a nickname/NetBIOS, then pass a blank key, for example:&nbsp;<code>""</code>. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>root</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.root
					</td>
                            <td>LDAP</td>
                            <td> If you do not use a dc component in the LDAP root or you want to specify a more complex root you need to set the LDAP root.  Use the "o=my,u=root" format. For example, for the domain, <code>example.lan</code>, the root would be <code>"o=example,u=lan"</code>. </td>
                        </tr>
                        <tr>
                            <td>serverSideSorting</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.server_side_sorting
					</td>
                            <td>LDAP</td>
                            <td>Whether the LDAP server is configured for server-side sorting of query results. If your LDAP&nbsp;server supports server-side sorting, set this option to <code>true</code>. If you are unsure whether your LDAP&nbsp;server supports this, enter <code>false</code>, as misconfiguration may cause errors.</td>
                        </tr>
                        <tr>
                            <td>rangeRetrieval</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.range_retrieval
					</td>
                            <td>LDAP</td>
                            <td>Whether the LDAP server is configured to return a range of query results for a request. This means that groups with many users will be requested in small sets instead of all at once. LDAP&nbsp;servers that support range retrieval will perform better for large queries. If your LDAP&nbsp;server supports range retrieval, set this option to <code>true</code>. If you are unsure whether your LDAP&nbsp;server supports range retrieval, enter <code>false</code>, as misconfiguration may cause errors.</td>
                        </tr>
                        <tr>
                            <td>bind</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.bind
					</td>
                            <td>LDAP</td>
                            <td>The way that you want to secure communication to the directory service. Enter <code class="highlighter-rouge">simple</code> for LDAP unless you are connecting to an LDAP server with Kerberos. For Kerberos, enter <code class="highlighter-rouge">gssapi</code>.</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.domain_custom_ports</td>
                            <td>LDAP</td>
                            <td>
                                <p class="note"><strong>Note</strong>: This key is only supported for  Tableau Server on Linux.</p>
                                <p>Allows you to map child domains and their LDAP ports. Domain and port are separated by a colon (:) and each domain:port pair is separated by a comma (,) using this format: <code>FQDN1:port,FQDN2:port</code></p>
                                <p>Example: <code>tsm configuration set -k wgserver.domain.ldap.domain_custom_ports -v childdomain1.lan:3269,childdomain2.lan:3269,childdomain3.lan:389</code></p>
                            </td>
                        </tr>
                        <tr>
                            <td>distinguishedNameAttribute</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.dnAttribute
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that stores the distinguished names of users. This attribute is optional, but it greatly improves the performance of LDAP queries.</p>
                                <p class="note"><b>Important</b>:&nbsp; Do not set this option as part of the initial configuration. Only set this after you have validated overall LDAP functionality. You must have a dnAttribute set in your organization before setting this key.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupBaseDn</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.baseDn
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>Use this option to specify an alternative root for groups. For example, if all of your group are stored in the base organization called "groups," then enter <code>"o=groups"</code>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>classnames</td>
                            <td>wgserver.domain.ldap.group.classnames
					</td>
                            <td>LDAP</td>
                            <td>
                                <p> By Default, Tableau Server will look for "group", "groupOfNames", or "groupOfURLs". If your LDAP group objects do not fit the default class name, override the default by setting this value. You can provide multiple classnames separated by commas.</p>
                                <p>If your group names include commas, you must escape them with a backslash (\). For example, if you have a group name, <code>groupOfNames, top</code>, then enter <code>"groupOfNames\, top"</code>.</p>
                                <p>Tableau LDAP&nbsp;implementation interprets LDAP objects as either user or group.&nbsp;Therefore, be sure that you are entering the most specific class name. Overlapping class names between users and groups may cause conflicts.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupBaseFilter</td>
                            <td>basefilter</td>
                            <td>wgserver.domain.ldap.group.baseFilter
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The filter that you want to use for groups of users of Tableau Server. You might specify an object class attribute and an organization unit attribute. For example: </p>
                                <p><code>"(&amp;(objectClass=groupofNames)(ou=Group))"</code>
                                </p>
                                <p>If <code>"(&amp;(objectClass=inetOrgPerson)(ou=People))"</code>  doesn't work in your LDAP&nbsp;implementation, then specify the base filter that works for your Tableau user base. </p>
                                <p>This is a required key. It cannot be blank.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupName</td>
                            <td>groupname</td>
                            <td>wgserver.domain.ldap.group.name
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to group names on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupEmail</td>
                            <td>groupemail</td>
                            <td>wgserver.domain.ldap.group.email
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to group email addresses on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupDescription</td>
                            <td>description</td>
                            <td>wgserver.domain.ldap.group.description
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to group descriptions on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>member</td>
                            <td>member</td>
                            <td>wgserver.domain.ldap.group.member
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>Specify the LDAP attribute that contains a list of distinguished names of users that are part of that group.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetGroupMap" class="xref">tsm user-identity-store set-group-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.memberURL
					</td>
                            <td>LDAP</td>
                            <td>Specify the name of the LDAP attribute that stores the LDAP query for dynamic groups. </td>
                        </tr>
                        <tr>
                            <td>userBaseDn</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.user.baseDn
					</td>
                            <td>LDAP</td>
                            <td>Use this option to specify an alternative root for users. For example, if all of your users are stored in the base organization called "users," then enter <code>"o=users"</code>.</td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>classnames</td>
                            <td>wgserver.domain.ldap.user.classnames
					</td>
                            <td>LDAP</td>
                            <td>
                                <p> By default Tableau Server looks for LDAP user object classes containing the string “user” and “inetOrgPerson”. If your LDAP user objects do not use these default class names, override the default by setting this value. You can provide multiple classnames separated by commas. For example: <code>"userclass1, userclass2"</code>.</p>
                                <p>If your names include commas, you must escape them with a backslash (\). For example, if you have a name, <code>Names, top</code>, then enter <code>"Names\, top"</code>.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userBaseFilter</td>
                            <td>basefilter</td>
                            <td>wgserver.domain.ldap.user.baseFilter
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The filter that you want to use for users of Tableau Server. You might specify an object class attribute and an organization unit attribute.</p>
                                <p>For example:</p>
                                <p><code>"(&amp;(objectClass=inetOrgPerson)(ou=People))"</code>
                                </p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userUsername</td>
                            <td>ldapusername</td>
                            <td>wgserver.domain.ldap.user.username
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user names on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userDisplayName</td>
                            <td>displayname</td>
                            <td>wgserver.domain.ldap.user.displayname
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user display names on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userEmail</td>
                            <td>email</td>
                            <td>wgserver.domain.ldap.user.email
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user email addresses on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userCertificate</td>
                            <td>certificate</td>
                            <td>wgserver.domain.ldap.user.usercertificate
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user certificates on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>N/A</td>
                            <td>thumbnail</td>
                            <td>wgserver.domain.ldap.user.thumbnail
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user thumbnail images on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userJpegPhoto</td>
                            <td>jpegphoto</td>
                            <td>wgserver.domain.ldap.user.jpegphoto
					</td>
                            <td>LDAP</td>
                            <td>
                                <p>The attribute that corresponds to user profile images on your LDAP server.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>memberOf</td>
                            <td>memberof</td>
                            <td>wgserver.domain.ldap.user.memberof</td>
                            <td>LDAP</td>
                            <td>
                                <p>Group that the user is a member of.</p>
                                <p>Native tsm command: Uses <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetUserMap" class="xref">tsm user-identity-store set-user-mappings  [options]</a> command.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>groupClassNames</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.group.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p> By Default, Tableau Server will look for "group", "groupOfNames", or "groupOfURLs". If your LDAP group objects do not fit the default class name, override the default by setting this value. </p>
                                <p> For configEntity: This option takes a list of strings, which requires passing each class in quotes, separated by a comma (no space) and within brackets. For example: <code>["basegroup","othergroup"]</code>.</p>
                                <p>For configKey: Enter each class, separated by a comma (no space) and within double quotes. For example: <code>"basegroup,othergroup”</code>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>userClassNames</td>
                            <td>N/A</td>
                            <td>wgserver.domain.ldap.user.classnames</td>
                            <td>LDAP</td>
                            <td>
                                <p> By default Tableau Server looks for LDAP user object classes containing the string “user” and “inetOrgPerson”. If your LDAP user objects do not use these default class names, override the default by setting this value. </p>
                                <p> For configEntity: This option takes a list of strings, which requires passing each class in quotes, separated by a comma (no space) and within brackets. For example: <code>["userclass1",userclass2”]</code>.</p>
                                <p>For configKey: Enter each class, separated by a comma (no space) and within double quotes. For example: <code>"userclass1,userclass2”</code>.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Calculated configKeys

The following Kerberos-related configKeys are calculated and set according to multiple environmental inputs. As such, they must be set by the native tsm command or configEntities. Do not attempt to set these configKeys manually.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 34%;">
                    <col style="width: 33%;">
                    <col style="width: 33%;">
                    </colgroup><tbody>
                        <tr>
                            <th>Calculated configKey</th>
                            <th>To use the native TSM command:</th>
                            <th>To use configEntity json:</th>
                        </tr>
                        <tr>
                            <td>
                                <p>wgserver.domain.ldap.kerberos.conf,</p>
                                <p>cfs.ldap.kerberos.conf</p>
                            </td>
                            <td>
                                <p>Set the Kerberos configuration file location with the <code>kerbconfig</code> option of <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command.</p>
                            </td>
                            <td style="color: #000000;">Set the Kerberos configuration file location with the <code>kerberosConfig</code> configEntity option.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>wgserver.domain.ldap.kerberos.keytab,</p>
                                <p>cfs.ldap.kerberos.keytab</p>
                            </td>
                            <td>Set the Kerberos keytab file location with the <code>kerbkeytab</code> option of <a href="https://help.tableau.com/current/server-linux/en-us/cli_user-identity_tsm.htm#TSMSetConnection" class="xref">tsm user-identity-store set-connection  [options]</a> command. </td>
                            <td style="color: #000000;">Set the Kerberos ketytab file location with the <code>kerberosKeytab</code> configEntity option.</td>
                        </tr>
                    </tbody>
                </table>

### Unsupported configKeys

Some unsupported configKeys are present in underlying .yml configuration files. The following keys are not intended for standard deployments. Do not configure these keys:

- wgserver.domain.ldap.kerberos.login
- wgserver.domain.ldap.guid
- wgserver.domain.fqdn: this key is redundant with wgserver.domain.default. The values for both keys must be the same. Only update wgserver.domain.fqdn if the value does not match wgserver.domain.default.