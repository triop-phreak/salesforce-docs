---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94b28292d26529f12970cf68ab83061fce023ca573855b4e1f8077c22d204a57
title: Email Send Error Codes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_email_send_error_codes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_email_send_error_codes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff8d8550a66a5cc069097b516ff7eab5dab25e36206025e77f6f556bb9017e09
description: Review error codes generated in Email Studio triggered emails.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Email Send Error Codes

Review error codes generated in Email Studio triggered emails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Some error codes don’t display in the Send Log. You can find some of the error codes in the Not Sent report.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d35716e39">Error Code</th>
          <th class="slds-cell-wrap" scope="col" id="d35716e42">Name</th>
          <th class="slds-cell-wrap" scope="col" id="d35716e45">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unsubscribed</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber’s status is unsubscribed.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">2</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Held</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber’s status is held.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">3</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Partner Unsubscribed</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber’s status in the partner system is unsubscribed.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">4</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Email Address</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber doesn’t have an email address.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">5</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Email Address</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber’s email address isn’t valid.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">6</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Duplicate Email</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber’s email address matches another subscriber’s.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">7</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Subscriber ID Provided</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid subscriber ID.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">8</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Subscriber ID</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing the subscriber key and subscriber ID.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">9</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Owner ID</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing the ID for the child client account in this enterprise account.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">10</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Required Attributes</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing required attributes for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">11</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">No AllSubscribers List Entry</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber isn’t on the AllSubscribers list for the account.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">12</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Owner ID Provided</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Child client account isn’t a member of the enterprise account.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">13</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Key Mismatch</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The stored subscriber key doesn’t match the subscriber key provided. Check the
            subscriber key you provided against the one in Marketing Cloud Engagement and try
            again.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">14</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Email Address Mismatch</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The stored email address doesn’t match the email address provided. Check the
            email address you provided against the one in Marketing Cloud Engagement and try
            again.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">15</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unspecified Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber didn’t pass validation. Contact your account executive.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">16</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Attribute Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber attribute value doesn’t match the attribute type.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">17</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Attribute Value Max Length Err</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber attribute is too long for the given attribute size limit.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">18</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Attribute Value Count</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Number of subscriber attributes doesn’t match the expected count.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">19</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Required Fields</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing required data extension fields for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">20</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Field Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Data extension field value doesn’t match the field type.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">21</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Duplicate Data Extension Row</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">You can’t insert a duplicate row into the triggered send data
            extension.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">22</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Data Extension Insert Failed</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Failed to insert a row into the triggered send data extension.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">23</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Domain Exclusion</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded by a domain exclusion list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">24</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">List Detective Exclusion</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded by List Detective.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">25</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Blacked Out</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber is blocked out. The triggered send will be rescheduled.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">26</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Build Email Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">An error occurred when attempting to build an email for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">27</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Suppression List Exclusion</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded by a suppression list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">28</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Opt Out List Exclusion</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded by an opt-out list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">29</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Subscriber Key Value</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber key value is null or empty.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">30</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Key Too Long</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber key value is too long. Enter a key that is 255 or fewer
            characters.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">31</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">List Level Opt Out</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber opted out of the list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">32</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing SendGroupID</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing required SendGroupID for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">33</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Account Level Opt Out</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber is globally unsubscribed at the account, enterprise, or business unit
            level.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">34</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Message File Name</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing SMTP subscriber message file name.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">35</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid EmailAddressID</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing or invalid EmailAddressID for the subscriber supporting data
            privacy.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">36</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Business Unit</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber isn’t a member of the enterprise business unit and is excluded by the
            business unit filter.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">37</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Queued Transaction Deleted</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message’s queued transaction is deleted.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">38</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid SalesforceID</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid SalesforceID for the subscriber key. Don’t use case-sensitive SFID values
            because SalesforceIDs aren’t case-sensitive.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">39</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Queue Cleared</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Queued unsent subscribers are cleared from the queue.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">40</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Deleted</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber or contact is deleted and can’t be added to Engagement.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">41</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Duplicate Subscriber</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber is a duplicate of a recent send.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">42</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Restricted For Processing</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber or contact is restricted for processing.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">43</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Request Expired</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Expired triggered send request to the subscriber or contact.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">44</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unprovisioned Country</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber's mobile number has an unprovisioned country code.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">45</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Mobile Number</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber's mobile number isn’t valid.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">46</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Render Failure</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber's message didn’t render properly.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">47</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Address Not Found</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber's mobile address not found.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">48</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Send Failure</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message to the Subscriber failed to send.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">49</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Expired</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message has expired and can’t be sent at the current time.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">50</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Send Time Data</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Request has invalid send time data and can’t be sent.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">51</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Too Long</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message is too long and can’t be sent.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">52</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Too Short</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message is too short and can’t be sent.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">53</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Character for Encoding</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message contains characters that are invalid for the specified
            encoding.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">54</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42"> Validation Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">There’s a validation error when evaluating the message.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">55</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Feedback Loop</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Message is configured such that it could result in a feedback sending loop and
            won’t be sent.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">56</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Token Resolution Failure</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Request to resolve a token to a destination address failed.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">57</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Decryption Failure</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Attempt to decrypt a field failed.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">100</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">An error occurred when building the email for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">101</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Failure</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Failed to send email to the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">102</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Excluded</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Excluded by the send-time filter.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">103</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Build Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">An error occurred when building the subscriber message.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">104</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Recursive Script Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">A submitted script contains a self-reference that can lead to an infinite
            recursion.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">105</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Send Time Data Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid send-time data XML.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">106</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Send Data Extension Source Row Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing source row for the subscriber in the data extension send
            source.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">107</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Subscriber Data Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing members_ source row.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">108</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing List Subscriber Data Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing tblListSub source row.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">109</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing Subscriber Key Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing subscriber key.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">110</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid Email Address Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid subscriber email address.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">111</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Script RaiseError</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber is excluded by a RaiseError function call.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">112</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Empty HTTPGet Return Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">An HTTPGet request for the subscriber returned an empty result.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">113</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Empty HTTPGet Function Return Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">An HTTPGet function request for the subscriber returned an empty
            result.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">114</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing SFID Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing subscriber’s Salesforce ID.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">115</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing SF Data Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing subscriber’s Salesforce data.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">116</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Missing SF Subscriber Data Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Missing subscriber’s SF Subscriber row.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">117</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Could Not Resolve Secure Email Token</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The account is configured for secure email addresses, but the secure email
            address token for the subscriber couldn’t be resolved.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">118</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Global Unsub</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Email address is on the Global Unsub list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">119</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Partner Unsub</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Email address is on the Partner Unsub list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">120</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">List Detective Exclusion</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Email address was excluded by List Detective.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">121</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Processed By Paired Member</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The alternate job in the highly available job pair processed the
            subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">122</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">SMTP File Not Found</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Can’t find file containing the subscriber’s SMTP message.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">123</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">SMTP File IO Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Can’t read file containing the subscriber’s SMTP message.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">124</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">SMTP File Format Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid format for the file containing the subscriber’s SMTP message. Use a valid
            format.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">125</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Decryption Failed</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Can’t decrypt an encrypted field on the sendable data extension.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">126</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Message Volume Limit Exceeded</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Exceeded account email volume limit. Can’t process subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">127</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Empty Subject</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The resolved email subject for the subscriber is empty.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">128</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Resolved Email Body Too Short</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">The resolved email body for the subscriber is too short.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">129</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Phone Number Validation Failed</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Phone number failed validation at send time.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">130</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Payload Exceeds Maximum</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Payload is too large.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">131</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Link Data Exceeds Maximum Size</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Compressed job subscriber link data is too large. Link database storage capacity
            is 256,000.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">132</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid CC Email Address Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid resolved CC email address for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">133</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Invalid BCC Email Address Error</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Invalid resolved BCC email address for the subscriber.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">134</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Deleted</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Can’t send because subscriber or contact is being processed for
            deletion.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">135</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Restricted For Processing</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Can’t send because subscriber or contact is restricted for processing.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">136</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber Key Mismatch</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber key or contact key doesn’t match the send data extension subscriber
            key.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">137</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Subscriber ID Mismatch</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber ID or contact ID doesn’t match the send data extension subscriber
            ID.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">138</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Exceeded Expiration Policy</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">
            <p>Expired triggered send request to the subscriber or contact after 72 hours have
              passed from the time the request is written to the triggered send queue.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">139</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Timedout In Queue</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Triggered send request to the subscriber or contact has timed out while waiting
            in the queue.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">140</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unverified From Email Address</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Unverified From email address.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">141</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">V2 Triggered Send Deleted From Queue</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber deleted by the CLEAR_TS_QUEUE slot worker.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1000</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unsubscribed List</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded from the send because subscriber is unsubscribed from the
            list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1010</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unsubscribed Master</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded from the send because subscriber is unsubscribed from the
            client All Subscribers list.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1020</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Unsubscribed Global</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded from the send because subscriber is globally unsubscribed
            from Marketing Cloud Engagement.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1030</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Held</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded from send because subscriber is in held status.</td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Error Code" headers="d35716e39">1040</td>
          <td class="slds-cell-wrap" data-label="Name" headers="d35716e42">Deleted</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d35716e45">Subscriber excluded from send because subscriber is deleted.</td>
        </tr>
      </tbody></table>