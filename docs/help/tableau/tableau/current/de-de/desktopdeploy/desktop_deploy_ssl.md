---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33b3ca1796c4d51fa859b0779cde5d4a18b6b667cb2365fc2ccbb247ab5a8adc
title: Konfigurieren von SSL
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/desktopdeploy/desktop_deploy_ssl.md
canonical_url: https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 080e68d88f6cc8dff64630adb56d634e235178edd3ca71b61f624ce4092afc67
description: Configure SSL to connect Tableau Desktop and Prep Builder to a server using SSL.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von SSL

Optional können Sie die SSL-Verschlüsselung (Secure Socket Layer) konfigurieren, um Tableau Desktop und Prep Builder mit einem Server zu verbinden, der SSL verwendet. Sie müssen sicherstellen, dass das erforderliche Stammzertifikat auf dem Computer installiert ist, auf dem Tableau Desktop und Prep installiert sind.

**Wichtig:** Tableau führt ein Upgrade von OpenSSL 3.1.0 auf OpenSSL 3.4.0 durch. Diese Änderung wird im Juni 2025 für Tableau Cloud und in Version 2025.2.0 für Tableau Desktop und Prep erfolgen. Tableau Server wird OpenSSL 3.4.0 ab Version 2025.3 verwenden. Diese Änderung ist wichtig, da OpenSSL 3.4.0 standardmäßig auf Level-2-Sicherheit eingestellt ist, was Schlüssel mit einer Länge von 2.048 Bit oder länger erfordert. Tableau hat Schlüssel dieser Länge schon seit Jahren empfohlen. Wenn Sie sich jedoch für die Level-1-Sicherheit entscheiden, müssen Sie neue Schlüsselpaare generieren und bereitstellen. Wenn Sie 2.048-Bit-Schlüssel (oder länger) wie empfohlen bereits generiert haben und verwenden, ist keine Aktion erforderlich. Weitere Informationen über das Generieren von Schlüsseln finden Sie unter [Generieren eines SSL-Schlüssels](https://help.tableau.com/current/server/de-de/ssl_cert_create.htm#generate-a-key) in der Tableau Server-Hilfe.

Führen Sie diese Schritte zusammen mit Ihrer IT-Abteilung oder Ihrem Systemadministrator durch.

Informationen zum Konfigurieren von Tableau Server für die Verwendung der SSL-Verschlüsselung finden Sie unter [Externe SSL-Konfiguration](https://help.tableau.com/current/server/de-de/ssl_config.htm).

## Konfigurieren von SSL für Tableau Desktop und Tableau Prep Builder

**Windows**

1. Kopieren Sie die Zertifikatdatei (.crt) auf den Computer, auf dem Tableau Desktop oder Tableau Prep Builder ausgeführt wird.
2. Doppelklicken Sie auf die Zertifikatdatei, klicken Sie auf Zertifikat installieren und klicken Sie dann auf **Weiter**.
3. Wählen Sie die Option Alle Zertifikate im folgenden Speicher ablegen aus.
    
    Wählen Sie Vertrauenswürdige Stammzertifizierungsstellen aus und klicken Sie dann auf OK > Weiter > Fertigstellen.
4. Stellen Sie sicher, dass die SSL-Zertifikatskettendatei in Tableau Server konfiguriert ist.
5. Warten Sie, bis der Import des Zertifikats abgeschlossen wurde, und klicken Sie dann auf OK.
6. Stellen Sie sicher, dass im Windows-Zertifikatsspeicher keine doppelten Zertifikate für Tableau Server CA vorhanden sind.
    
    1. Geben Sie im Startmenü `certmgr` ein und öffnen Sie dann Computerzertifikate verwalten.
    2. Navigieren Sie zu Vertrauenswürdige Stammzertifizierungsstellen > Zertifikate.
    3. Wenn doppelte Zertifikate für Tableau Server vorliegen, öffnen Sie sie nacheinander und überprüfen Sie die Seriennummer auf der Registerkarte Details.
    4. Löschen Sie alle Tableau Server-Zertifikate mit Seriennummern, die nicht mit dem korrekten Tableau Server-Zertifikat übereinstimmen.
    5. Befolgen Sie die Schritte 3 und 4 für doppelte Tableau Server-Zertifikate unter Zwischenzertifizierungsstellen > Zertifikate.

**Mac**

1. Stellen Sie sicher, dass die SSL-Zertifikatskettendatei in Tableau Server konfiguriert ist.
2. Fügen Sie dem Keychain Ihres Computers das Stammzertifikat hinzu, um sicherzustellen, dass die Zertifizierungsstelle von Ihrem Computer als vertrauenswürdig eingestuft wird. Weitere Informationen finden Sie unter [Zertifikate zu einem Schlüsselbund hinzufügen mit Schlüsselbundverwaltung auf Mac](https://support.apple.com/guide/keychain-access/add-certificates-to-a-keychain-kyca2431/mac) auf der Apple Support-Site.
    
    **Haftungsausschluss:** Links zu externen Websites werden so weit wie möglich richtig, aktuell und relevant gehalten. Tableau kann jedoch nicht die Richtigkeit oder Aktualität des Inhalts auf den Seiten externer Anbieter gewährleisten. Bei Fragen zu den Inhalten wenden Sie sich direkt an die externe Website.