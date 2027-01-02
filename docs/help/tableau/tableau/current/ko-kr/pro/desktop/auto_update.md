---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b448ecb077ec3f010de1627c028c4f1b153b56f7f380664d5683af0890b20bf9
title: 제품 업데이트 설정 또는 해제
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a78bd318d83b9fdeace33a915ed435aebcaf95c4711cfd580496e4de1cf5e313
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 제품 업데이트 설정 또는 해제

항상 가장 최신 기능을 사용하고, 보안 취약점을 해결하며, 문제를 수정할 수 있도록 Tableau Desktop에는 제품 업데이트 기능이 포함되어 있습니다.Tableau Desktop을 시작할 때 업데이트된 Tableau Desktop 유지 관리 버전이 있으면 제품 업데이트 메시지가 나타납니다.즉시 업데이트를 다운로드하고 Tableau를 종료할 때 설치됩니다.

업데이트를 연기하거나 건너뛰도록 선택할 수도 있습니다.이렇게 하면 언제라도 도움말 > 제품 업데이트 확인을 선택하여 제품 업데이트를 확인할 수 있습니다.

제품 업데이트를 설정하거나 해제하는 방법에 대한 자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 업데이트 제어](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_updates_admin.htm) 문서를 참조하십시오.

다음에 유의하십시오.

- 제품 업데이트 설치 프로그램은 Downloads/TableauAutoUpdate 폴더에 다운로드됩니다.Downloads 폴더가 존재하지 않는 경우에는 TEMP/TableauAutoUpdate 폴더에 다운로드됩니다.
- 제품 유지 관리가 만료된 경우 업데이트가 다운로드되지 않고 컴퓨터에 설치되지 않습니다.자세한 내용은 [Tableau 라이선스 갱신](https://www.tableau.com/ko-kr/support/product-renewal-faqs)을 참조하십시오.
- 제품 업데이트 메시지가 표시되지 않을 수 있습니다.이렇게 하는 이유는 매우 다양합니다.자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [Tableau Desktop 설치 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot.htm) 문서의 **유지 관리 업데이트 문제 해결** 섹션을 참조하십시오.

## 제품 업데이트 해제

제품 업데이트는 기본적으로 설정됩니다.도움말 메뉴나 Windows에서 설치 프로그램을 실행하여 제품 업데이트를 해제할 수 있습니다.

### 도움말 메뉴 사용

도움말 \> 설정 및 성능 > 자동 제품 업데이트 사용을 선택하고 확인란을 선택 취소합니다.

### 설치 프로그램 실행(Windows 전용)

Windows에서 제품 업데이트를 해제하려면 Tableau Desktop 설치 프로그램을 실행한 다음 사용자 지정을 클릭합니다.사용자 지정 설치 대화 상자에서,

1. Tableau 제품 업데이트 확인 확인란을 선택 취소합니다.
2. 설치를 클릭합니다.

제품 업데이트를 다시 설정하려면 설치 프로그램을 실행하고 사용자 지정을 클릭한 다음 확인란을 선택합니다.

## 관리자 제품 업데이트 제어

관리자가 사용자를 대상으로 하는 제품 업데이트를 해제하거나 설정할 수 있습니다.또한 사용자에게 업데이트를 제공할 Tableau Desktop 버전을 결정할 수도 있습니다.사용자에게 원하는 버전으로 업데이트(또는 업데이트하지 않도록 선택)하게 하는 대신 관리자가 선택한 버전으로 업데이트하도록 만들 수 있습니다.자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 업데이트 제어](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_updates_admin.htm) 문서를 참조하십시오.