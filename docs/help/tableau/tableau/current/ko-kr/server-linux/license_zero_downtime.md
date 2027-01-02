---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f527d4568479cbc88e152c5f33a867a8c3f7c4a91c992d36b90cf46790a14909
title: ZDT(Zero Downtime) 라이선싱
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 875a12d3c8a62fdeef2ded830a10f36950cc2e6c996b4174672e019b69ca8897
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# ZDT(Zero Downtime) 라이선싱

Tableau Server 버전 2021.1에 도입된 ZDT(Zero Downtime) 라이선싱을 사용하면 라이선스 만료 날짜, 용량 또는 설치된 기능이 변경될 때 다시 시작해야 할 필요 없이 거의 모든 라이선싱 변경 내용을 Tableau Server에 적용할 수 있습니다.

## Tableau Server를 다시 시작해야 하는 경우는 언제입니까?

다시 시작이 필요하지 않은 라이선스 업데이트를 적용하면 Tableau Server에 업데이트된 라이선싱 세부 정보를 Server 전체에 적용하는 중이라는 내용의 메시지가 표시됩니다. 그러나 일부 상황에서는 라이선스 업데이트를 적용할 때 Tableau Server를 다시 시작해야 합니다. 예를 들어 기능을 줄이거나 허용된 데이터 원본 연결을 변경하는 제품 키를 활성화 또는 비활성화하는 경우 변경 후 Tableau Server를 다시 시작해야 합니다. 다시 시작이 필요한 경우 Tableau Server에 업데이트된 라이선싱 세부 정보 적용하려면 Server를 다시 시작하라는 내용의 메시지가 표시됩니다. 다음 표에는 라이선스 변경 시 Tableau Server를 다시 시작해야 하는 시기가 나와 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>라이선스 변경</th><th>다시 시작 필요</th></tr><tr><td>라이선스 기간 연장</td><td>아니요</td></tr><tr><td>사용자 라이선스 용량 추가 또는 축소</td><td>아니요</td></tr><tr><td>코어 라이선스 용량 추가</td><td>아니요</td></tr><tr><td>코어 라이선스 용량 축소</td><td>예</td></tr><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span> 또는 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스 추가</td><td>아니요</td></tr><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span> 또는 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 라이선스 제거</td><td>예</td></tr><tr><td>허용된 데이터 원본 변경</td><td>예</td></tr><tr><td>만료된 제품 키</td><td>예</td></tr></tbody></table>