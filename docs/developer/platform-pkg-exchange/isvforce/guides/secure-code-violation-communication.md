---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e35bf07177f816f8850abf60d502506f4c522c08708fe034e1bb5f422624232
title: Secure Communication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-communication.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-communication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b829e1059558e292e03b4f93aeb8158d5e7815c8e30b55335e9bf6c1db3f062
products:
  - AppExchange
---

# Secure Communication

Ensure that your solution is reachable exclusively over secure connections such as SFTP and HTTPS. Avoid using HTTP and FTP because these protocols don’t encrypt the information that flows over the internet.

Use SSH file transfer protocol (SFTP) when sending and receiving file transfers. SFTP uses encryption algorithms to securely move files and provides a higher level of protection than FTP.

Use hypertext transfer protocol secure (HTTPS) to send data between a web browser and a website. In HTTPS, communication is encrypted using transport layer security (TLS), which protects the data in transit. Use secure versions of TLS, disable weak ciphers, generate long keys, and redirect incoming requests that use HTTP to HTTPS.

To prevent man-in-the-middle downgrade attacks, use HTTP strict transport security (HSTS). In these attacks, hackers intercept communication and redirect visitors from an HTTPS version of a resource to an HTTP copy.

To learn more, see [Secure Coding Secure Communications](https://developer.salesforce.com/docs/atlas.en-us.secure_coding_guide.meta/secure_coding_guide/secure_coding_secure_communications.htm).

