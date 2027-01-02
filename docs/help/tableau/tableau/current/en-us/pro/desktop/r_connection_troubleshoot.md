---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 453f312459b1ddf0464a494ae17c659cf5926452874957f15097b8d70f475b6f
title: Troubleshooting External Service Connections
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/r_connection_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/r_connection_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1622146b680442547578724a1e1cbd620663a891f3ef6827ac5d0221293950f3
description: Troubleshoot analytics extension connections and SCRIPT function errors.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Troubleshooting Analytics Extensions Connections

This topic describes errors you can receive when Tableau is connected to an external analytics extension service.

Note: Tableau technical support cannot assist with writing, troubleshooting, or debugging external scripts.

## Errors that can occur when communicating with any analytics extension

<table class="table--plain">
                    <colgroup><col class="Column-Column1" style="width: 50%;">
                    <col class="Column-Column1" style="width: 50%;">
                    </colgroup><tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><b>Error Message</b>
                            </td>
                            <td class="BodyD-Column1-Body1"><b>Comments</b>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Unsupported type passed as an argument to SCRIPT function.</td>
                            <td class="BodyD-Column1-Body2">
                                <p>Tableau can only export the following Tableau data types to R:</p>
                                <ul>
                                    <li>
                                        <p>Number (Decimal)</p>
                                    </li>
                                    <li>
                                        <p>Number (Whole)</p>
                                    </li>
                                    <li>
                                        <p>Boolean</p>
                                    </li>
                                    <li>
                                        <p>String</p>
                                    </li>
                                    <li>
                                        <p>Date</p>
                                    </li>
                                    <li>
                                        <p>Date/Time
</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Unexpected number of results returned by SCRIPT function. Function expected %2 values; %1 values were returned.</td>
                            <td class="BodyD-Column1-Body1">The script result must be either a scalar or vector of length one that is replicated for all rows, or a vector of length equal to the number of rows in the Tableau result table.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Certificate file is not valid for the specified connection (%1 %2:%3). Check that the same certificate is used for both server and client, the certificate file is not corrupted and has valid dates.</td>
                            <td class="BodyD-Column1-Body2">Verify that the certificate you are using to connect to the external service is encoded and formatted correctly. You must connect with a valid PEM-encoded x509 certificate with the extension .crt.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">The result returned by the SCRIPT function is of an unexpected type.</td>
                            <td class="BodyD-Column1-Body1">
                                <p>Occurs when an invalid data type is received. Tableau can only import the following data types from an Rserve server:</p>
                                <ul>
                                    <li>
                                        <p>RDouble</p>
                                    </li>
                                    <li>
                                        <p>RInteger</p>
                                    </li>
                                    <li>
                                        <p>RLogical</p>
                                    </li>
                                    <li>
                                        <p>RCharacter</p>
                                    </li>
                                </ul>
                                <p>For TabPy, Tableau can import the following data types:</p>
                                <ul>
                                    <li>
                                        <p>List of floating point numbers</p>
                                    </li>
                                    <li>
                                        <p>List of integers</p>
                                    </li>
                                    <li>
                                        <p>List of Booleans</p>
                                    </li>
                                    <li>
                                        <p>List of strings</p>
                                    </li>
                                </ul>
                                <p>This error is also reported if the result is null or if there was a script execution error for which Tableau could not collect an explanation from the external server.
</p>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">An error occurred while communicating with the external service.</td>
                            <td class="BodyD-Column1-Body2">Tableau runs all external scripts inside of the "try" external function. This error is displayed along with an external-service-generated  error message when the “try” function traps an evaluation error.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">This external service connection does not support authentication. Try connecting without specifying a password.</td>
                            <td class="BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Authentication failed. Please provide a valid external service username and password.</td>
                            <td class="BodyD-Column1-Body2">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">An unsupported authentication type is enabled in the external service.</td>
                            <td class="BodyD-Column1-Body1">Either disable external service authentication or change to plaintext password authentication.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">No external service connection configured. Specify a server name and try again.</td>
                            <td class="BodyD-Column1-Body2">See <a href="https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm" class="xref">Pass Expressions with Analytics Extensions</a>.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">The calculation '%1' contains a SCRIPT_ function that requires an internal service connection. Configure your external service connection to enable custom scripts.</td>
                            <td class="BodyD-Column1-Body1">See <a href="https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm" class="xref">Pass Expressions with Analytics Extensions</a>.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">The workbook you are attempting to publish contains SCRIPT_ functions that require an external service connection. Custom scripts are not allowed in public workbooks.</td>
                            <td class="BodyD-Column1-Body2">You cannot publish workbooks containing external service scripts to Tableau Public.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Tableau Public does not support running custom scripts that require external services. To take advantage of external services, upgrade to <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional Edition.</td>
                            <td class="BodyD-Column1-Body1">The "Tableau Public" in this error refers to <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Tableau Reader does not support running custom scripts that require external services. To take advantage of external services, upgrade to <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional Edition.</td>
                            <td class="BodyD-Column1-Body2">You cannot view workbooks containing external service  scripts in Tableau Reader.</td>
                        </tr>
                    </tbody>
                </table>

## Errors that can occur only with an Rserve Server

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0">
                    <colgroup><col class="Column-Column1" style="width: 25%;">
                    <col class="Column-Column1" style="width: 75%;">
                    </colgroup><tbody>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1"><b>Error Message</b>
                            </td>
                            <td class="BodyD-Column1-Body1"><b>Comments</b>
                            </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Unrecognized Rserve signature.</td>
                            <td class="BodyD-Column1-Body2">The Rserve header signature must be "Rsrv".</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Unrecognized Rserve version.</td>
                            <td class="BodyD-Column1-Body1">The Rserve header version must be "0103".</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Unrecognized Rserve protocol.</td>
                            <td class="BodyD-Column1-Body2">The Rserve header protocol must be "QAP1".</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Authentication failure when connecting to R.</td>
                            <td class="BodyD-Column1-Body1">Tableau attempted and failed to authenticate with Rserve. Verify that you entered a valid password.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Incorrect number of bytes in parameter/body.</td>
                            <td class="BodyD-Column1-Body2">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">The length of data which Tableau read does not equal the length promised by the header.</td>
                            <td class="BodyD-Column1-Body1">&nbsp;</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Unrecognized response type.</td>
                            <td class="BodyD-Column1-Body2">The transport protocol type when reading a result was not SEXP as expected.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Excessively long  &lt;type&gt;vector.</td>
                            <td class="BodyD-Column1-Body1">Unreasonably large number measuring the length of data sent to or from Rserve possibly indicating a corrupt protocol header. </td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Invalid Rserve command.</td>
                            <td class="BodyD-Column1-Body2">Tableau may have improperly implemented the Rserve protocol.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Response from server was Error <code>&lt;&lt; (uint32_t)status &lt;&lt;</code> . See Rsrv.h for details.</td>
                            <td class="BodyD-Column1-Body1">Various error conditions are documented in the comments in Rsrv.h.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Excessively long header offset.</td>
                            <td class="BodyD-Column1-Body2">This may be due to a garbled header with an unreasonable offset to response data.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">Rserve socket failed.</td>
                            <td class="BodyD-Column1-Body1">A login, script evaluation, read pending check, result read, or Tableau field to R script argument assignment threw a non-standard exception.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">The external service uses an unsupported authentication type.</td>
                            <td class="BodyD-Column1-Body2">
                        To support running both SSL-enabled and plaintext connections to an Rserve instance, the Rserve Server administrator must add the following entry to the Rserve configuration file on the Rserve Server:
                        <p><code>plaintext enable</code></p></td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">A crypto-system error has occurred on RServe.</td>
                            <td class="BodyD-Column1-Body1">An error has occurred with RServe's encryption system. Check the RServe logs for more details.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">RServe has initiated closing due to a security violation.</td>
                            <td class="BodyD-Column1-Body2">RServe closed the connection due to a security violation. 
Check the RServe logs for more details.
</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">The External Service Configuration is set for a secure connection but missing a certificate.</td>
                            <td class="BodyD-Column1-Body1">When establishing a secure connection to an External Service, you are required to upload the certificate with which you expect this External Service to be signed. Connections to servers that are not signed by this certificate will be refused. This ensures that you are only sending your data to trusted servers.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">Certificate file is not valid for the specified connection (%1 %2:%3). Check that the same certificate is used for both server and client, the certificate file is not corrupted and has valid dates</td>
                            <td class="BodyD-Column1-Body2">The certificate provided is not valid for this connection configuration. Check to see that it matches the certificate signing the External Service server, that it is PEM encoded, and that it is valid for today’s date.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">External service connection certificate is invalid</td>
                            <td class="BodyD-Column1-Body1">The certificate provided is invalid. Check to see that the certificate is PEM encoded, and that it is valid for today’s date.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyE-Column1-Body2">External service connection failed to create SSL/TLS context</td>
                            <td class="BodyD-Column1-Body2">Tableau failed to initialize a secure environment for this given External Service configuration. Check to see that the host and port are correct, and that the certificate is valid.</td>
                        </tr>
                        <tr class="Body-Body1">
                            <td class="BodyE-Column1-Body1">External service failed to connect with SSL/TLS</td>
                            <td class="BodyD-Column1-Body1">Tableau failed to establish a secure connection to the External Service. Verify that the External Service is configured to support secure connection, and that the certificate provided matches the one signing the External Service.</td>
                        </tr>
                        <tr class="Body-Body2">
                            <td class="BodyB-Column1-Body2">External service server protocol is unrecognized</td>
                            <td class="BodyA-Column1-Body2">A protocol was prepended to the host that is not recognized or supported by Tableau. If connecting to RServe, no protocol is expected. If connecting to TabPy, the HTTP protocol is expected when establishing a plaintext connection, and the HTTPS protocol is expected when establishing a secure connection.</td>
                        </tr>
                    </tbody>
                </table>

## Other issues

### SCRIPT functions run even in logical statements that evaluate as false

A function that sends an expression to a running external service instance will be executed even when it is within a logical statement that would otherwise prevent it from being executed. This is true for logical functions such as IF, IIF, and CASE. For example:

IF 1==0 THEN
  \[\[R script code\]\]
ELSE
  "1 does not equal 0"
END