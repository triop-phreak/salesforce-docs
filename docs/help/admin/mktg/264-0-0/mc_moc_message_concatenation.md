---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93813800eba827f002dbd1cd19996088f2791b4973f94d7cdb432c74269fd6a3
title: Message Concatenation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_moc_message_concatenation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_moc_message_concatenation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5628b1487b44cd69432cfb5ed224a813693f19cf4336d4d11e0fcea210602360
description: Many markets allow you to concatenate messages, or to deliver multiple messages together as one long message. During message creation in MobileConnect, select Concatenate Message to concatenate your outbound message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Message Concatenation

Many markets allow you to concatenate messages, or to deliver multiple messages together as one long message. During message creation in MobileConnect, select **Concatenate Message** to concatenate your outbound message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note Message concatenation is not available in all markets, but is supported in the US. MobileConnect displays the concatenate option only when you select a short or long code for a location that allows concatenation.

If you concatenate your message, your maximum character count per message is reduced by seven characters. Messages longer than 160 characters are reduced to 153 characters. Messages longer than 70 characters containing any non-GSM characters are reduced to 67 characters. The reduction happens because concatenating a message adds a header to the metadata in an SMS message. This header provides the message delivery order to the carrier. While this header doesn't show on a mobile device, it uses a small amount of data that would otherwise be used for more characters.

You are charged for the number of sends that would have occurred if the message wasn’t concatenated.

For inbound messages, MobileConnect records only the first 153 characters of messages longer than 160 characters. If an inbound message contains any non-GSM characters and is longer than 70 characters, MobileConnect records only the first 67 characters of the message.

![Example Outbound Message 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_example.png)

Example Outbound Message 1

Without concatenation, this outbound message is deployed as two messages because it exceeds the maximum character count:

Spring has arrived at Laneys! Exclusive sale is this weekend, April 4-7. Get 10% off entire selection! Don't miss out on these deals!! Reply HELP for help or STO (160/160 characters) P to stop receiving messages. (36/160 characters)

With concatenation, the same messages are deployed as one send and delivered as one message on a mobile device. You are still charged for two sends.

Spring has arrived at Laneys! Exclusive sale is this weekend, April 4-7. Get 10% off entire selection! Don't miss out on these deals!! Reply HELP for help or STOP to stop receiving messages. (196/153 characters)

![Example Outbound Message 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_example.png)

Example Outbound Message 2

Without concatenation this outbound message is deployed as four messages because it exceeds the maximum character count.

La primavera ha llegado a Laneys !! La venta exclusiva es este fin de (70/70 characters) semana, del 4 al 7 de abril. Obtenga 10% de descuento en toda la selec (70/70 characters) ción! Responda HELP para obtener ayuda o STOP para dejar de recibir me (70/70 characters) nsajes. (7/70 characters)

With concatenation, the same message is deployed as one send and delivered as one message on a mobile device. You are still charged for four messages.

La primavera ha llegado a Laneys !! La venta exclusiva es este fin de semana, del 4 al 7 de abril. Obtenga 10% de descuento en toda la selección! Responda HELP para obtener ayuda o STOP para dejar de recibir mensajes. (217/67 characters)