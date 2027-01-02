---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dba249cead5d620320b4ed67566ddfbf67c8b26561f7e42202dda7e491e803a3
title: 콘텐츠 소유권 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/owner.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/owner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89df9dc54854a7d71e28aa56a46e68fb58d2319f4610f6d831a65fae4ac4bcf0
description: Manage and change content ownership for data sources, workbooks, flows, and projects.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 콘텐츠 소유권 관리

Tableau Server에서 데이터 원본, 통합 문서 또는 흐름을 게시하거나 프로젝트를 만드는 사용자는 해당 항목의 _소유자_가 됩니다. 콘텐츠 소유자, 적절한 사이트 역할이 있는 프로젝트 리더 또는 관리자는 콘텐츠 자산의 소유권을 변경할 수 있습니다. 소유권을 다시 할당한 후 원래 소유자는 해당 콘텐츠 항목과 특별히 연결되지 않으며 프로젝트 또는 해당 특정 항목에 대한 사용 권한에 의해 접근 권한이 결정됩니다.

## 소유권을 변경하거나 얻을 수 있는 사용자(콘텐츠 유형별)

다음 표에 설명되어 있는 것처럼, 소유권을 변경하거나 얻을 수 있는지 여부는 콘텐츠 자산에 대한 사용 권한과 관계에 따라 결정됩니다.

**참고:** 전체 프로젝트 리더 액세스 권한은 일부 사이트 역할에서만 사용할 수 있습니다. 자세한 내용은 [프로젝트 수준 관리](https://help.tableau.com/current/server-linux/ko-kr/projects.htm#project-admin)를 참조하십시오.

<table class="simple-table"><colgroup><col style="width: 30%;" title="1"><col style="width: 30%;" title="2"><col style="width: 40%;" title="2"></colgroup><tbody><tr><td><b>콘텐츠 자산 유형</b></td><td><b>소유권을 변경할 수 있는 사용자</b></td><td><b>소유권을 얻을 수 있는 사용자</b></td></tr><tr><td><p><strong>최상위 프로젝트</strong></p></td><td><ul><li>서버 관리자<sup>1</sup></li><li>사이트 관리자</li></ul></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer(게시 가능)</li></ul></td></tr><tr><td><p><strong>하위(중첩)&nbsp;프로젝트</strong></p></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>프로젝트 소유자</li></ul></td><td><p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 및 <span class="mc-variable Variables.siterole-basic variable">Viewer(뷰어)</span>를 <i>제외한</i> 모든 관리자 또는 소유자</p></td></tr><tr><td><strong>통합 문서 및 데이터 원본</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>통합 문서 또는 데이터 원본 소유자</li><li>항목이 포함된 프로젝트의 프로젝트 리더 또는 소유자</li></ul></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li>Explorer(게시 가능)</li></ul></td></tr><tr><td><strong>메트릭</strong>(레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/metrics_create.htm">메트릭 만들기 및 문제 해결(사용 중지)</a>을 참조하십시오.)</td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>메트릭 소유자</li><li>항목이 포함된 프로젝트의 프로젝트 리더 또는 소유자</li></ul></td><td><p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 및 <span class="mc-variable Variables.siterole-basic variable">Viewer(뷰어)</span>를 <i>제외한</i> 사이트의 모든 관리자 또는 사용자</p></td></tr><tr><td><strong>흐름</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>흐름 소유자(2025.2 이상)</li></ul></td><td><ul><li><p>서버 관리자</p></li><li><p>사이트 관리자</p></li><li><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></li></ul><p class="note"><b>참고</b>: 버전 2025.1 이하에서 서버 및 사이트 관리자는 본인이 소유자가 되도록만 변경할 수 있습니다.</p></td></tr><tr><td><strong>데이터 역할</strong><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>데이터 역할 소유자</li><li>항목이 포함된 프로젝트의 프로젝트 리더 또는 소유자</li></ul></td><td><p><span class="mc-variable Variables.sku-explorer variable">Explorer</span> 및 <span class="mc-variable Variables.siterole-basic variable">Viewer(뷰어)</span>를 제외한 사이트의 모든 관리자 또는 사용자</p></td></tr><tr><td><strong>모음</strong></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>모음 소유자</li></ul></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li><span class="mc-variable Variables.siterole-author variable">Creator</span></li><li><span class="mc-variable Variables.sku-explorer variable">Explorer</span></li><li><span class="mc-variable Variables.siterole-basic variable">Viewer(뷰어)</span></li></ul></td></tr><tr><td><strong>가상 연결</strong><sup>2</sup></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>가상 연결 소유자</li></ul></td><td><ul><li>서버 관리자</li><li>사이트 관리자</li><li>Creator</li></ul></td></tr></tbody></table>

1 서버 관리자 사이트 역할은 Tableau Server에만 적용되며 Tableau Cloud에는 적용되지 않습니다.

2 가상 연결에는 Data Management가 필요합니다. 자세한 내용은 [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오. 참고로 가상 연결을 편집하려면 데이터베이스 자격 증명이 있어야 합니다.

## 콘텐츠 소유권 변경 고려 사항

- Tableau Server에서 사용자를 제거하기 전에 사용자가 콘텐츠 자산을 소유하지 않는지 확인하십시오.
    - 사용자가 콘텐츠를 소유하는 경우 먼저 해당 자산의 소유권을 재할당해야 사용자를 삭제할 수 있습니다. 그렇지 않으면 사용자의 사이트 역할이 라이선스 없음으로 설정되지만 사용자는 삭제되지 않으며, 관리자만 해당 콘텐츠에 대한 작업을 수행할 수 있습니다. 사용자의 사이트 역할을 라이선스 없음으로 설정하거나 사용자를 삭제하기 전에, 내장된 자격 증명이 있는 통합 문서 또는 데이터 원본의 소유권을 다시 할당합니다.
    - 기초 데이터에 연결하기 위한 내장된 자격 증명을 포함하는 통합 문서, 데이터 원본 또는 흐름의 소유권을 변경하는 경우 내장된 자격 증명이 삭제되므로 연결하려면 다시 인증해야 합니다.
    
    **참고:** 관리되는 키 체인을 사용하는 내장된 자격 증명에는 적용되지 않습니다. 그러한 경우 소유권이 변경된 후에도 자격 증명이 보존됩니다.
    
    게시된 데이터 원본에 대한 연결은 원래 흐름 소유자를 사용하여 인증되고 해당 사용 권한에 기반하여 권한 부여됩니다. 새 소유자에게는 해당 데이터 원본에 대해 필요한 읽기/쓰기 권한이 필요합니다. 그렇지 않으면 데이터 원본에 연결하거나 데이터 원본에 쓰려고 할 때 흐름이 실패합니다.
    
    - 흐름에 대한 입력 또는 출력 데이터 원본의 소유권을 새 소유자에게 이전하거나 데이터 원본에 대한 사용 권한을 업데이트해야 할 수 있습니다.
    - Tableau Server에서 연결 정보를 편집하여 내장된 자격 증명을 업데이트할 수 있습니다. 자세한 내용은 [연결 편집](https://help.tableau.com/current/server-linux/ko-kr/connections_modify.htm)을 참조하십시오. 흐름의 경우 Tableau Prep 웹 작성에서 흐름을 열고 편집한 다음 새 자격 증명을 사용하여 흐름을 다시 게시할 수 있습니다.
- 게시된 흐름에 대한 소유권만 이전할 수 있습니다. 흐름 초안의 소유권은 변경할 수 없습니다.
- 프로젝트에 대한 사용 권한을 잠그지 않은 경우 콘텐츠 소유권이 부여된 사용자가 사용 권한 지침을 알고 있는지 확인하거나 소유권을 변경할 때 사용 권한을 고려해야 합니다. 잠기지 않은 프로젝트에서는 기본적으로 콘텐츠 소유자가 자신의 콘텐츠에 대한 사용 권한을 설정할 수 있습니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server-linux/ko-kr/permissions.htm#LockProject)을 참조하십시오.
- 메트릭 소유자를 Viewer(뷰어) 또는 Explorer의 사이트 역할을 가진 사용자로 변경할 수는 있지만, 그렇게 하면 메트릭 새로 고침이 일시 중단되므로 권장되지 않습니다. 메트릭을 새로 고치거나 삭제하거나 덮어쓰려면 Creator 또는 Explorer(게시 가능)의 사이트 역할이 필요합니다.

## 콘텐츠 리소스의 소유자 변경

1. Tableau Server 웹 환경에 로그인하고 탐색 메뉴에서 탐색을 선택합니다.
2. 다른 사람에게 할당할 콘텐츠로 이동합니다.
    - 동일한 유형의 콘텐츠(예: 여러 통합 문서)를 여러 번 다시 할당하려면 드롭다운 메뉴에서 콘텐츠 유형을 선택합니다.
    - 동일한 프로젝트에서 여러 항목을 다시 할당하려면 프로젝트로 이동합니다.
        
        하위 프로젝트를 찾을 수 있는 위치를 모르는 경우 필터를 표시하고 Show all projects(모든 프로젝트 표시)를 선택합니다.
    - 동일한 소유자에게 여러 콘텐츠 항목을 다시 할당하려면 사용자 페이지에서 사용자를 찾습니다.
3. 다시 할당하려는 항목을 선택한 다음 동작 > **소유자 변경**을 선택합니다.
    
    표시되는 다른 메뉴 명령은 콘텐츠 유형에 따라 다릅니다.
    
    ![](/tableau/current/ko-kr/server-linux/ko-kr/Img/owner_wkbks_change.png)
4. 사용자 이름을 입력하거나 목록에서 사용자를 선택합니다.
    
    ![선택한 통합 문서 및 흐름의 소유자를 변경하기 위한 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/owner_change_256.png)
5. **소유자 변경**을 선택합니다.