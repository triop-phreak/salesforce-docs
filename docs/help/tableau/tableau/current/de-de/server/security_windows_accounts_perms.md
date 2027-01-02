---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e93a52cc5b2206779fc40861e9f90e8818e9fca8805cd8cb4be0dd736bd5eef5
title: Windows- Accounts und -Berechtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/de-de/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e6d20c42853a0dba32036a78cdce1d9faed3ed0b5160d083fc6926f2305a3b0
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Windows- Accounts und -Berechtigungen

In diesem Thema werden die von Tableau-Server verwendeten Konten und die im Tableau-Server Setup festgelegten Ordnerrechte beschrieben.

## Accounts

Die folgenden Konten werden von Tableau Server verwendet:

**Lokales Administratorkonto**: Der Account, den Sie zur Installation von Tableau Server verwenden, muss ein Mitglied der Gruppe der lokalen Administratoren sein. Um TSM-Befehle auszuführen oder auf die TSM Web-Benutzeroberfläche zuzugreifen, muss der Account ein Mitglied der Gruppe des lokalen Administrators sein. Siehe [Anmelden bei der Webschnittstelle von Tableau Services Manager](https://help.tableau.com/current/server/de-de/sign_in_tsm.htm).

**Das "Run As Service"-Konto**: Viele Dienste werden unter dem Konto ausgeführt, das als "Run As Service"-Konto konfiguriert ist. Standardmäßig ist das Netzwerkdienstkonto als "Run As Service"-Konto konfiguriert. Wenn Tableau Server jedoch auf Ressourcen in Active Directory zugreifen muss, müssen Sie das "Run As Service"-Konto so konfigurieren, dass ein Active Directory-Benutzerkonto verwendet wird. Wenn Sie ein Domänenbenutzerkonto für das Konto "Run As Service" angeben, setzt Tableau Server die entsprechenden Berechtigungen auf dem lokalen Computer für das von Ihnen angegebene Benutzerkonto. Der Account sollte nicht Mitglied der Gruppe der lokalen Administratoren sein. Weitere Informationen finden Sie unter ["Ausführen als"-Dienstkonto](https://help.tableau.com/current/server/de-de/runas.htm).

**Netzwerkdienst**: Die folgenden Dienste laufen immer als Netzwerkdienst:

- Tableau Server-Koordinationsdienst
- Tableau Server-Clientdateidienst
- Tableau Server Administration Controller

**Lokaler Service**: Der Lizenzierungsdienst wird unter dem Konto Local Service ausgeführt.

**System**: Der Dienst Tableau-Server Administration Agent wird unter dem Systemkonto ausgeführt. Der Dienst "Administrationsagent" ist für die Installation, Konfiguration und Überwachung des Dienstes verantwortlich.

## Berechtigungen

Windows ordnet dem Stammverzeichnis jeder Festplatte Standardberechtigungen zu. Diese Berechtigungen sind so eingestellt, dass sie an Unterordner und Dateien vererbt werden. Die Funktionalität von Tableau-Server basiert auf diesen Berechtigungsmodellen für Standardinstallationen:

- Gruppe der lokalen Administratoren: Diese Gruppe erhält die volle Berechtigung für alle Verzeichnisse auf dem Computer. Das Systemkonto gehört implizit zur Gruppe der lokalen Administratoren. Wie im vorherigen Abschnitt erwähnt, muss das Konto, mit dem Sie TSM installieren und ausführen, vollen Zugriff auf den Computer haben, wie es durch die Mitgliedschaft in der lokalen Administratorengruppe vorgesehen ist. Nachdem Sie Tableau Server installiert haben, können Sie jedoch eine Windows-Gruppe für die TSM-Verwaltung angeben. Weitere Informationen finden Sie unter [Konfigurieren einer benutzerdefinierten TSM-Verwaltungsgruppe](https://help.tableau.com/current/server/de-de/security_tsm_admin_group.htm).
- Die lokale Benutzergruppe erhält Lese-/Ausführberechtigungen. Der Benutzerkonto, das Sie als Dienstkonto Run As angeben, muss ein Mitglied der lokalen Benutzergruppe sein. Netzwerkdienst und lokaler Dienst gehören zwangsläufig zur lokalen Benutzergruppe.

Weitere Informationen darüber, wie die Verzeichnisstruktur in einer benutzerdefinierten Installation implementiert wird, finden Sie unter [Vor der Installation ...](https://help.tableau.com/current/server/de-de/requ.htm#Non-defa).