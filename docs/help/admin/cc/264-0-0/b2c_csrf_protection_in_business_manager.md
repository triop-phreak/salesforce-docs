---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 877643abfd5cc91a99a8b4336e692d5c7e0fe3c0bfd4f5a2432cfbd7d6bb5c4c
title: Cross-Site Request Forgery (CSRF) Protection for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_csrf_protection_in_business_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_csrf_protection_in_business_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03e5f277e9d70f61e7b6caf90bd718fce3f64bc1d3bc0d10ed4aa5578b89d583
description: A CSRF attack forces a victim to make a protected request to Business Manager. This request can severely disrupt your business. To protect pages from CSRF attacks, Business Manager injects tokens into requests and logs failed validations. Use the log entries to troubleshoot failed requests.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Cross-Site Request Forgery (CSRF) Protection for B2C Commerce

A CSRF attack forces a victim to make a protected request to Business Manager. This request can severely disrupt your business. To protect pages from CSRF attacks, Business Manager injects tokens into requests and logs failed validations. Use the log entries to troubleshoot failed requests.

## How Business Manager Validates CSRF Tokens

When a Business Manager page makes a request to the B2C Commerce server, the page injects a special CSRF token into the request. When the server receives the request, it determines whether the request is trying to perform a protected, potentially harmful, action. If it is, the server attempts to validate the injected token. On success, the server completes the protected action and returns the expected response. On failure, the server logs a warning and sometimes returns an error page.

When you see an error page, follow the given steps and retry the page where the error occurred. If the attempt succeeds, you can ignore the error. If the attempt fails and you see the error again, you're likely experiencing and being protected from a CSRF attack. In this case, contact your security department.

Not all CSRF-related errors or log entries indicate an attack. A Salesforce admin can troubleshoot CSRF log entries to investigate their underlying causes and determine an appropriate course of action. If you're using a custom Business Manager extension, ask a developer to modify the extension's custom code to insert CSRF tokens. In other cases, you can [allowlist](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&release=264.0.0&type=5 "To configure CSRF, allowlist user agents and pipeline and start nodes.") either a specific pipeline or user agent.

## CSRF Log Entry Format

B2C Commerce CSRF log entries have this format.

```
Pipeline CSRF Token not valid[reason]: pipeline-startNode, token: (token|no_token) :: Origin: URL Referrer: URL :: UserAgent: agent
            
```

Where:

- _reason_ is a string explaining why the validation failed. Some possible reasons are:
    - Origin validation: The request came from a website that isn't a Business Manager page.
    - No token: The request lacks a CSRF token.
    - CSRF token validation: The token is incorrect for this user, or it has timed out (1-hour timeout).
    - Exception occurred: Something unexpected happened during processing. This error is a catch-all.
- _pipeline_ is the name of the pipeline in the request.
- _startNode_ is the name of the start node in the request.
- _token_ is the token received by the server (if one was sent in the request).
- _no\_token_ is a string indicating that no token was found in the request: "CSRF token doesn't exist."
- _URL_ is a URL indicating where the request originated. If the request doesn't include the Origin or Referrer header, the entry shows "Not Provided".
- _agent_ is the first 32 characters of the user agent.

To find these entries in your log files, search for the string "Pipeline CSRF Token."

See [Log Center](https://help.salesforce.com/s/articleView?id=cc.b2c_log_center.htm&release=264.0.0&type=5 "Log Center is a B2C Commerce application that you can use to view realm logs messages generated from system and custom code. From Log Center, you can access all your tenant realm logs for primary instance groups (PIGs) and secondary instance groups (SIGs). View the Log Center dashboard, search for logs, set up log streaming, and view Control Center audit events.").

## Resolve CSRF Validation Failures From Attacks, Custom Extensions, and Expired Tokens

The B2C Commerce server creates log entries whenever it expects a valid CSRF token but either can't find one or finds an invalid one. These situations can cause log entries:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74069e182">Situation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74069e185">Possible Remedy</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e182 ">The Business Manager user was attacked. If the user reached the error
              page after visiting another site, the other site tried to make a protected
              request to Business Manager, and the framework has properly protected
              against the attack.</td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e185 ">The Business Manager user reports this attack to their security
              department.</td>

          </tr>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e182 ">
              <p>The Business Manager user wasn't attacked, and the log entry suggests
                that no token was found. A likely cause is that the automatic token
                injection failed to inject properly in custom Business Manager
                extensions.</p>
              <p>This can happen in several places, including:</p>
              <ul>
                <li>A URL that formed inside a JavaScript variable, as an argument for a
                  JavaScript method, or as an onclick handler</li>

                <li>A URL that formed inside a <code>&lt;meta&gt;</code> tag, in
                  particular, refresh</li>

                <li>A URL that formed inside an <code>&lt;isset&gt;</code> or
                  custom-defined tags</li>

                <li>A URL defined inside a pipeline, pipeline dictionary, or code</li>

              </ul>
            </td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e185 ">
              <p>To add the token manually, the developer uses the
                <code>dw.web.URL.appendCSRFTokenBM()</code> method. For example,
                the developer can change this code.
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;meta http-equiv="refresh" 
content="0; URL=${dw.web.URLUtils.url('ViewAccount-Show').toString()}"&gt;</code></pre>
              <p>to this:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;meta http-equiv="refresh" 
content="0; URL=${dw.web.URLUtils.url('ViewAccount-Show').appendCSRFTokenBM().toString()}"&gt;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e182 ">The Business Manager user wasn’t attacked, and the log entry suggests
              that the token was invalid. Because tokens become invalid after 60 minutes,
              a user can return to an old browser tab and make a request that fails to validate. This can also occur on a few pages that
              update the data shown within that page without going to another page within
              Business Manager.</td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e185 ">The Business Manager user can refresh the page where the error
              occurred.</td>

          </tr>
        </tbody>
      </table>

## Resolve CSRF Validation Failures From Requests Outside Business Manager Pages

These situations in B2C Commerce involve requests that don't come from a protected Business Manager page:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74069e283">Situation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74069e286">Possible Remedy</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e283 ">The Business Manager user wasn't attacked. Instead of making the request
              to the server from a Business Manager page, the user made the request from an
              email, a bookmark, or a separate website.</td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e286 ">
              <p>To support requests from emails, bookmarks, or separate websites, ask a developer to create a start node in the pipeline. This node
                serves as a safe redirect to the intended page.</p>
              <p style="margin-bottom:0;">When the developer completes this task, a Salesforce admin can <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&amp;release=264.0.0&amp;type=5" title="To configure CSRF, allowlist user agents and pipeline and start nodes.">allowlist</a> the redirect pipeline-start node combination. This action turns off CSRF validation for that start node for all users.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e283 ">The Business Manager user wasn't attacked, but the request can't be
              protected or hasn’t been protected yet.</td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e286 ">A Salesforce admin can use a CSRF <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&amp;release=264.0.0&amp;type=5" title="To configure CSRF, allowlist user agents and pipeline and start nodes.">allowlist</a> to
              temporarily turn off validation on either the pipeline or pipeline/start
              node combination. We don’t recommend this action.</td>

          </tr>
          <tr class="">
            <td data-label="Situation" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e283 ">An automated script collects data from a Business Manager instance, or
              imports data for automated testing.</td>

            <td data-label="Possible Remedy" class="slds-cell-wrap" style="vertical-align:top;" headers="d74069e286 ">
              <p>A Salesforce admin can use a CSRF <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&amp;release=264.0.0&amp;type=5" title="To configure CSRF, allowlist user agents and pipeline and start nodes.">allowlist</a> to
                allow the User-Agent of the script. If you use this approach, we
                recommend that you use a non-browser user-agent string. This action turns off the validation logic for all requests where the User-Agent exactly matches that allowlisted value. </p>
              <p style="margin-bottom:0;">Alternatively, customers can give the automated scripts knowledge of the
                CSRF token that’s embedded in every Business Manager page. The scripts
                can use the token in script-based requests to mimic the behavior of
                browser-based navigation.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Cross-Site Request Forgery (CSRF) Allowlist for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_csfr_allowlist_settings.htm&release=264.0.0&type=5 "To configure CSRF, allowlist user agents and pipeline and start nodes.")