---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c321e93e6cd8375332c52dd955f279c4ea6889eab467478ebc4107837cb0ec0
title: Email Log File Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_logs_format.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_logs_format.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 385bf7b028ab3ba48a0fe8164d9d2612f567e3cda4c916216176b65c7764007d
description: Use the fields in an email log file to investigate email delivery status, errors, security, and authentication.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Email Log File Fields

Use the fields in an email log file to investigate email delivery status, errors, security, and authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:28.57142857142857%">
          <col style="width:71.42857142857143%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18030e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e63 ">To access email logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e63 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Each row of the log file contains these fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18030e97">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18030e100">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Date/Time</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The date and time that the <samp class="parmname">Mail Event</samp> occurred, in
                UTC.</p>
              <p style="margin-bottom:0;">Example: 3/06/2009 13:37</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Internal Message ID</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The unique internal ID of the message</p>
              <p style="margin-bottom:0;">Example:
                <code>16/A4-20983-88E21E84</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Mail Event</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The latest email event in the mail server. Each <samp class="parmname">Mail Event</samp>
                has one of these values.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">R</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Reception. The Mail Transfer Agent (MTA) received the message.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">D</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Delivery. The message was delivered.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">T</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Transient failure. The email transmission was delayed. Salesforce retries
                  delivery over a 24-hour period. The first attempt occurs five minutes after
                  the first transient failure, the second occurs ten minutes after that, the
                  third twenty minutes after that, and so on.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">P</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Permanent failure. The email couldn’t be delivered.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: T</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Recipient</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The email address of the person to whom the email is sent.
              </p>
              <p style="margin-bottom:0;">Example: <samp class="filepath">admin@acme.com</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Sender</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The Envelope From address used in the email. The default value is the email
                address of the person who sent the email. If <a href="https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_enable_email_security_compliance.htm&amp;type=5&amp;language=en_US" target="_blank">Email Security Compliance</a> or <a href="https://help.salesforce.com/s/articleView?id=sales.emailadmin_bounce_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Bounce Management</a> is enabled, this address
                contains <samp class="filepath">*.bnc.salesforce.com</samp>.
              </p>
              <p style="margin-bottom:0;">Example: <samp class="filepath">user@acme.com</samp></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Remote Host</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The IP address of the application server that delivered the email to the email
                server
              </p>
              <p style="margin-bottom:0;">Example: 10.0.0.1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Bytes Transferred</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The byte size of the email.
              </p>
              <p style="margin-bottom:0;">Example: 11856</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">User ID</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The Salesforce ID of the user who sent the email.
              </p>
              <p style="margin-bottom:0;">Example: <code>00540000000rSXT</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Message ID Header</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The ID header at the beginning of every email.
              </p>
              <p style="margin-bottom:0;">Example:
                <code>21749386.​106091224027705044.​JavaMail.​sfdc@na2-app4-2-sjl.​ops.sfdc.net</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Retry Count</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The number of attempts made to deliver the email.
              </p>
              <p style="margin-bottom:0;">Example: 11</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Seconds in Queue</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The number of seconds the email message waited in the queue before
                delivery.
              </p>
              <p style="margin-bottom:0;">Example: 300</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Delivery Stage</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The delivery stage of the email.</p>
              <p>Here are the values of the stages in the
                order that they appear during the SMTP sequence.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;"><code>BANNER</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Simple Mail Transfer Protocol (SMTP) connection response.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>EHLO</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The beginning of the session with the mail server.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>STARTTLS</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Establishes a secure communication session with the email server.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>MAIL FROM</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Announces the sender of the email.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>RCPT TO</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Announces the recipient of the email.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>DATA</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Announces that the subsequent text is the email message.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>BODY</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The SMTP server sends the body of the email to the recipient.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>RSET</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Resets the server state, ending the session.</dd>

              </dl>
              <p>These responses can appear at any point during the delivery sequence.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;"><code>while not connected</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The client is trying to establish a connection.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>while idle</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The client has connected, but isn’t sending or receiving any commands.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>reading confirmation</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">A command was sent and the client is waiting for a response.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>handshaking TLS</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">An error occurred while trying to establish a secure connection.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>out of band bounce</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The receiving server accepted a command, but then rejected the command for
                  an unknown reason.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>in unknown state</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">An unknown error occurred.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: <code>during RCPT TO</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Relay Address</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The hostname of the designated relay system.
              </p>
              <p style="margin-bottom:0;">Example: relay.my.org</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Relay Port</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The port of the designated relay system
              </p>
              <p style="margin-bottom:0;">Example: 587</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 "><samp class="parmname">Delivery Status Notification</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>After every delivery stage, the mail server sends a three-digit response code.
                The first number indicates whether the command was successful or unsuccessful. The
                second digit indicates the type of error, and the third digit provides additional
                information to resolve the potential problem.</p>
              <p>Use the first digit to determine the
                state of the message.</p>
              <ul>
                <li><code>1xx</code>—Positive preliminary reply. The command was accepted, but
                  the server has received no response.</li>

                <li><code>2xx</code>—Positive completion reply. The requested action was
                  completed successfully.</li>

                <li><code>3xx</code>—Positive intermediate reply. The command was accepted,
                  but the requested action requires more information.</li>

                <li><code>4xx</code>—Transient negative completion reply. The command wasn’t
                  accepted and the requested action didn’t occur. However, the error condition is
                  temporary and the mail server can request the action again.</li>

                <li><code>5xx</code>—Permanent negative completion reply. The command wasn’t
                  accepted and the requested action didn’t occur.</li>

              </ul>
              <p>Every email service provider implements the codes differently, so there’s no
                comprehensive list for what the second or third digits indicate.</p>
              <p>For more
                information on these codes, view the official SMTP documentation, section 4.2.1:
                <a href="http://www.ietf.org/rfc/rfc2821.txt?number=2821" target="_blank">http://​www.ietf.org/rfc/rfc2821.txt​?number=2821</a>
              </p>
              <p style="margin-bottom:0;">Example:
                <code>421 no adequate servers</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">TLS_Cipher</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>For successfully delivered emails, the email’s encryption. This information is
                valid only when <samp class="parmname">Mail Event</samp> is D.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;"><code><var>TLS
                      version</var>:<var>cipher</var></code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Transport Layer Security (TLS) version and cipher.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>:</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The message wasn’t encrypted.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">None</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The message was used for an internal delivery.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: <code>TLSv1.2:AES256-GCM-SHA384</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">TLS_Verified</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>If the email was encrypted and successfully sent, this value indicates whether
                the client verified the encryption certificate with the configured certificate authorities.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Verified</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The client verified the peer certificate with the configured certificate
                  authorities.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Unverified</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The client couldn’t verify the peer certificate with the configured
                  certificate authorities.</dd>

              </dl>
              <p>This information is valid only when <samp class="parmname">Mail Event</samp> is D for
                delivery.</p>
              <p style="margin-bottom:0;">Example: <code>Verified</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Email Direction</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The direction of the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Inbound</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Emails sent via external senders to specific service addresses in
                  Salesforce.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Outbound</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Emails that originate in Salesforce and sent to targeted recipients.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: Outbound</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Sent via TLS</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>Indicates whether the email was sent via TLS.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">
                  <code>true</code>
                </dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Sent via TLS</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">
                  <code>false</code>
                </dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Sent without TLS </dd>

              </dl>
              <p style="margin-bottom:0;">Example: <code>true</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">TLS Option</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The TLS setting used for the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;"><code>0</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">None.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>1</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Preferred. If the message transfer agent (MTA) advertises TLS and a common
                  cipher was negotiated, TLS was used. If TLS couldn’t be negotiated, the email
                  was delivered.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>2</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Required. If TLS couldn’t be negotiated or a common cipher couldn’t be
                  agreed on, the email bounced back to the originator.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>3</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Preferred Verify. If the MTA advertises TLS, a common cipher was negotiated,
                  and Salesforce verified the receiver, TLS is used. Verification means that a
                  valid certificate authority signed the receiver’s certificate and the hostname
                  in the certificate matches the host to which we connected. If TLS couldn’t be
                  negotiated or the verification failed, the email was delivered
                  unencrypted.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;"><code>4</code></dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Required Verify. If TLS couldn’t be negotiated, a common cipher couldn’t be
                  agreed on, or the sender couldn’t be verified, the email bounced back to the
                  originator. Verification means that a valid certificate authority has signed
                  the receiver’s certificate and the hostname in the certificate matches the
                  host to which we connected.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: 1</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">SPF status</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The Sender Policy Framework (SPF) authentication status of the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Pass</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The SPF check succeeded, and the email passed the authentication
                  process.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Fail</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The SPF check failed.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">None</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">An SPF record wasn’t published for the sender's domain.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: Pass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Sender ID status</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>Sender ID authentication status of the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Pass</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Sender ID check succeeded, and the email passed the authentication
                  process.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Fail</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Sender ID check succeeded, and the email passed the authentication
                  process.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">None</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">No Sender ID check was performed.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: Pass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Sender ID PRA status</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The Sender ID PRA (Purported Responsible Address) authentication status of the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Pass</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Sender ID PRA check succeeded, and the email passed the authentication
                  process.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Fail</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The Sender ID PRA check failed, or the email failed the authentication
                  process.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">None</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">No Sender ID PRA check was performed.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: Pass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">DomainKeys status</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>DomainKeys status of the email.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Pass</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The DomainKeys check succeeded.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Fail</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The DomainKeys check failed.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">None</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Typically occurs when a DomainKeys check wasn’t performed.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: Pass</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">Header From</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The <samp class="parmname">From</samp> field in the email header.
              </p>
              <p style="margin-bottom:0;">Example: My Email &lt;my.email@example.com&gt;</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">DKIM Selector</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>The DKIM selector of the email.</p>
              <p>A DKIM selector is a string used to locate
                the appropriate public key in the sender's DNS records.</p>
              <p>In this example DKIM
                signature, the DKIM selector is
                selector202307.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DKIM-Signature: v=1; a=rsa-sha256; d=example.com; s=selector202307; c=relaxed/simple; q=dns/txt; h=From:Subject:Date:Message-ID; bh=XXXXXXXXXXXXXXXXXXXXXX; b=YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY </code></pre>
              <p style="margin-bottom:0;">Example: selector202307</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">DKIM Domain</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>If a DomainKeys Identified Mail (DKIM) key signed the email message, the domain
                for the cryptographic keys used to sign the email message.</p>
              <p>In this example DKIM
                signature, the <samp class="parmname">DKIM Domain</samp> is example.com.</p>
              <p>
                <code>DKIM-Signature: v=1; a=rsa-sha256; d=example.com; ... </code>
              </p>
              <p style="margin-bottom:0;">Example: example.com</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e97 ">
              <samp class="parmname">DKIM Success</samp>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d18030e100 ">
              <p>Indicates whether the DKIM-Signature header was included in the email headers.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">
                  <code>true</code>
                </dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The email headers included the DKIM-Signature header.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">
                  <code>false</code>
                </dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The email headers didn’t include the DKIM-Signature.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">none</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Either the DKIM Domain or DKIM Selector wasn’t available.</dd>

              </dl>
              <p style="margin-bottom:0;">Example: <code>true</code></p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Check the Delivery Status of Email Sent from Salesforce](https://help.salesforce.com/s/articleView?id=sales.email_logs_edit.htm&release=264.0.0&type=5 "Request an email log to investigate the delivery of email sent through Salesforce in the last 30 days. Email logs support general troubleshooting and delivery analysis, but occasional limits on data availability make them unsuitable for audit, compliance, or legal evidence.")
- [Email Log Considerations and Limits](https://help.salesforce.com/s/articleView?id=sales.emailadmin_emaillogs_considerations.htm&release=264.0.0&type=5 "Before you request an email log, review request limits, what an email log includes, and when log data can be incomplete. Email logs help Salesforce admins investigate the delivery of email sent through Salesforce, but email logs aren't an audit record.")
- [Certificates and Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_keys_about.htm&type=5&language=en_US)
- [_Knowledge Article_: How to Check the Permanent Failure Rate of Emails Sent from Salesforce](https://help.salesforce.com/s/articleView?id=000363421&type=1&language=en_US)
- [Email Logs](https://help.salesforce.com/s/articleView?id=sales.emailadmin_monitor_emails_sent_from_salesforce.htm&release=264.0.0&type=5 "Request an email log to investigate the delivery of sent through Salesforce within the last 30 days. Email logs contain delivery information for each message, including the sender and recipient, date and time, delivery, and any associated error codes. Email logs serve as a troubleshooting tool, but occasional limits on data availability make them unsuitable for audit, compliance, or legal evidence.")