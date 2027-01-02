---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7748173cf02dad0f295bd425861d19b9493a8a60a6a86533e433e7a280aae74
title: 제품 키의 만료 날짜 및 특성 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/license_refresh.md
canonical_url: https://help.tableau.com/current/server/ko-kr/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1054625d11d852e4b88dc6cd5bd3be3d9b6a8803ecc84c9c00ad762234751419
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 제품 키의 만료 날짜 및 특성 새로 고침

Server ATR 및 USL(업데이트 가능한 구독 라이선스)를 사용하는 경우 새 구독 기간을 구매하거나 역할 및/또는 기능을 배포에 추가할 때 제품 키를 새로 고칠 필요가 없습니다. Tableau Server 라이선스 용량, 기능 및 구독 기간에 대한 변경 사항을 반영하도록 USL 제품 키를 업데이트할 수 있고 Server ATR에서 백그라운드 프로세스로 사용자의 제품 키를 자동으로 새로 고치기 때문입니다.

**참고:** 최근에 구독을 갱신하면서 USL을 사용하도록 설정한 경우 여기에 설명된 방식으로 라이선스를 새로 고칠 수 없습니다. 대신, Tableau 고객 포털에서 배포 내에서 활성화해야 하는 새로운 USL 호환 제품 키를 참조하십시오. 자세한 내용은 [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server/ko-kr/activate.htm)을 참조하십시오. 원래 제품 키는 갱신되지 않았으므로 배포에서 사용하지 않아야 합니다.

Server ATR을 사용하지 않는 경우 제품 키를 수동으로 새로 고칠 수 있습니다. 만료 날짜가 되기 전에 구독(한시적) 제품 키를 새로 고치면 제품 키는 변경되지 않지만 만료 날짜는 변경됩니다. 이로 인해 Tableau 고객 포털에 나열된 제품 키와 Tableau Server TSM 제품 키 목록에 나열된 제품 키 간에 불일치가 발생할 수 있습니다. 제품 키는 만료 날짜 당일이나 그 직후에 변경됩니다. 구독(한시적) 제품 키를 새로 고치지 않고 만료되는 경우 Tableau 작동이 중지되며 Server ATR을 사용하든 수동 활성화 방법을 사용하든 관계없이 Tableau 고객 포털에서 새 제품 키를 활성화하여 Tableau Server 설치에 대한 라이선스를 다시 받아야 합니다.

반면, 제품 키가 영구적(레거시)이고 유지 관리가 만료된 경우 Tableau는 계속 작동하지만 유지 관리를 갱신할 때까지는 업그레이드에 액세스할 수 없게 됩니다. Server ATR을 사용하지 않는 경우 유지 관리를 갱신한 후 기존 제품 키를 새로 고쳐 해당 유지 관리 만료 날짜를 업데이트합니다. 제품 키는 변경되지 않습니다. 다양한 제품 키 유형 및 관련 라이선스에 대한 자세한 내용은 [tsm licenses list](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)를 참조하십시오.

**참고**: 이 항목에서는 Tableau Server, Advanced Management 및 Data Management의 만료 날짜를 새로 고치는 방법에 대해 설명합니다. Tableau Desktop에서 유지 관리 날짜를 새로 고치는 것에 대한 자세한 내용은 Tableau Desktop 및 Tableau Prep 배포 가이드에서 [제품 키 새로 고침](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only)을 참조하십시오.

## 시작하기 전에

라이선스의 만료 날짜를 확인합니다. 만료 날짜는 아래 TSM 웹 인터페이스 절차에 따르거나 CLI에서 [tsm licenses list](https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm#TSMLicenseList)를 실행하여 확인할 수 있습니다.

- 이 날짜를 [Tableau 고객 포털](http://customer.tableausoftware.com/)에 표시된 날짜와 비교합니다.
- 포털에 예상한 날짜가 표시되지 않는 경우 [Customer Success](https://www.tableau.com/ko-kr/support/customer-success) 팀에 문의하십시오.
- 라이선스를 갱신하려면 [Tableau 갱신](https://www.tableau.com/ko-kr/support/renew) 웹 페이지를 방문하십시오.

TSM 날짜가 Tableau 고객 포털에 표시된 날짜와 일치하지 않고 후속 새로 고침 작업이 실패하는 경우 [Tableau 지원](https://www.tableau.com/ko-kr/support)에 문의하십시오.

**참고:** 오프라인 환경에서 제품 키를 새로 고치려면 Tableau 고객 포털을 방문하여 최신 갱신에 대한 오프라인 활성화 ID를 받은 다음 활성화하십시오. 오프라인 활성화에 대한 자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오. Tableau Server를 시작하기 전에 모든 제품 키를 활성화하십시오. 그렇지 않으면 일부 사용자가 라이선스 없음 상태가 될 수 있습니다.

1. Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 계속하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.
2. 브라우저에서 TSM을 엽니다.
    
    https://<tsm-computer-name>:8850
3. **구성** 및 라이선스를 클릭하고 모두 새로 고침을 클릭합니다.
    
    ![모두 새로 고침 단추가 하이라이트된 라이선스 페이지입니다.](/tableau/current/ko-kr/server/ko-kr/Img/licensing-refresh.png)

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 명령을 실행합니다.
    
    `tsm licenses refresh`