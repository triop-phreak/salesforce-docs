---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e121fb53196fddbc23d68ff8ab42e86d02170084a830ef9f1d9509557efa23a
title: 사이트 역할 제한 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f67762eeeab265ee2be7dad0b89cbe2614540241f0331d5ea6932454ba42f60d
description: Set maximum license limits per site role on a Tableau Server site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 역할 제한 관리

서버 관리자는 사이트 역할 제한을 만들어 지정된 사이트에서 사용할 수 있는 각 유형(Creator, Explorer, Viewer(뷰어))의 최대 라이선스 수를 설정할 수 있습니다. 서버 관리자가 사이트 역할 제한을 설정한 후 사이트 관리자는 해당 사이트 역할 제한까지 사용자를 추가(자동으로 라이선스를 사용함)할 수 있습니다. 사용자가 서버 전체에서 여러 사이트의 멤버인 경우 해당 사용자는 라이선스 하나(서버에서 사용자에게 부여된 가장 높은 수준의 사이트 역할에 해당하는 라이선스)만 사용하지만 각 사이트의 제한 계산에는 포함됩니다. 서버 관리자는 사이트 역할 제한 계산에 포함되지 않습니다.

각 사이트 역할의 기능에 대해 자세히 알아보려면 Tableau Server 도움말 [라이선스 개요](https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm#userbased-licenses)에서 사용자 기반 라이선스를 참조하십시오. 서버 관리자가 사이트 역할 제한을 설정하는 방법에 대한 자세한 내용은 [사이트 설정 참조](https://help.tableau.com/current/server-linux/ko-kr/sites_add.htm)를 참조하십시오.

## 사이트에서 역할 제한 만들기

사이트 관리자가 사이트 사용자를 관리할 수 있게 만들기 전에 서버 라이선스를 확인하여 서버 전체에 라이선스를 할당할 방법을 결정하거나 서버에 새 사용자를 추가할 수 있도록 용량을 추가할 수 있습니다.

서버 관리자는 웹 UI의 설정 페이지나 [REST API](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online)를 통해 사이트 역할 제한을 구성할 수 있습니다.

사이트에서 사이트 역할 제한을 구성하려면:

1. 사이트에 대한 설정 페이지의 일반 탭으로 이동합니다.
    - 단일 사이트인 경우 측면 탐색에서 설정 및 일반을 차례로 클릭합니다.
    - 여러 사이트가 있는 경우 구성하려는 사이트를 선택하고 설정 및 일반을 차례로 클릭합니다.
2. 사용자 관리에서 서버 및 사이트 관리자가 사용자를 추가/제거할 수 있는지 지정합니다.
3. 다음으로 사용자 수 제한에서 사이트 역할 제한을 선택합니다.
4. Creator, Explorer 및 Viewer(뷰어)에 대한 제한을 설정합니다.
5. 저장을 클릭합니다.

서버 관리자는 다음과 같은 제한 내에서 사이트 역할 제한을 설정할 수 있습니다.

- 사이트 역할 제한은 서버에서 활성화된 해당 유형의 라이선스 수를 초과할 수 없습니다.
- 사이트 역할 제한은 해당 사이트에 이미 존재하는 해당 사이트 역할의 사용자 수보다 작을 수 없습니다.
- 한 라이선스 유형에 대해 제한을 설정한 경우 모든 라이선스 유형에 대해 제한을 설정해야 합니다.
- 역할에 대한 제한이 비어 있으면 서버 라이선스 제한이 사용됩니다.

## 사이트 역할 제한이 충족되는 경우

사용자가 사이트에 Explorer로 추가되는 경우 사이트가 Explorer에 대해 설정된 역할 제한을 충족하지 않는 한 사용자는 Explorer 라이선스를 사용합니다. 역할 제한이 충족되는 경우 몇 가지 다른 작업이 실행됩니다.

- 더 높은 계층에 사용 가능한 라이선스가 있는 경우 사용자는 사이트에 Explorer로 추가되지만 Creator 라이선스를 사용하게 됩니다.
- 더 높은 수준의 라이선스를 사용할 수 없는 경우 사용자는 사이트에 라이선스가 없는 사용자로 추가됩니다.

사이트 역할 제한은 Viewer(뷰어)가 Explorer 라이선스 사용하는 것처럼 자신에게 지정된 사이트 역할과 다른 라이선스를 사용하고 있는 사용자의 영향을 받을 수 있습니다. 이 경우 관리자는 이러한 사용자의 라이선스를 해제하고 사이트 역할 할당량을 업데이트할 수 있습니다. 라이선스 문제를 해결하는 방법에 대한 자세한 내용은 [라이선스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/unlicensed.htm)을 참조하십시오.