---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5de702ae09dd862ed0faa3d3685f7637f5841e256a900343258b5cdd71c0f54
title: 사용자 지정 글꼴 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e531c476ca846b015efd3815798b33383515c32c87f2f4ade18f1e22fc43c69a
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 글꼴 사용

Tableau에는 비주얼리제이션에 사용할 수 있는 다양한 글꼴이 제공됩니다. 여기에는 기본 서체인 Tableau의 글꼴이 포함됩니다. 하지만 제공된 글꼴 이외의 글꼴을 사용해야 할 수도 있습니다. 예를 들어 회사 브랜드 고유의 글꼴을 사용해야 할 수 있습니다.

Tableau에서 사용자 지정 글꼴을 사용하려면 먼저 Tableau를 실행하는 컴퓨터에 해당 글꼴을 설치해야 합니다. 이러한 컴퓨터에는 Tableau Desktop을 실행하는 컴퓨터가 포함되며, Tableau Server에 게시하는 경우 Tableau Server를 실행하는 모든 컴퓨터가 포함됩니다.

> [!IMPORTANT]
> 
> **중요**: Tableau Desktop에 지정된 글꼴이 Tableau Server의 모든 노드에 설치되어 있지 않으면 Tableau Server는 기본 글꼴을 대체합니다.

Tableau Server가 글꼴을 올바르게 렌더링할 수 있게 하려면 대부분의 브라우저에 설치된 글꼴 목록에 있는 글꼴인지 확인하십시오. 이와 같이 일반적으로 설치된 글꼴을 "웹 적합" 글꼴이라고 하며 [여기](https://www.cssfontstack.com/)에 자세한 내용이 나와 있습니다.

**참고:** Tableau Server에서 통합 문서를 다운로드하는 경우 사용자 지정 글꼴이 함께 다운로드되지 않습니다.

글꼴 설치에 대한 자세한 내용은 다음 링크를 참조하십시오.

- [Windows에서 글꼴 설치 또는 제거하는 방법](https://support.microsoft.com/ko-kr/kb/314960)(Microsoft 기술 자료)
- [Mac 기본 사항: 서체 관리자](https://support.apple.com/ko-kr/HT201749)(Apple 지원)

글꼴을 설치하면 Tableau Desktop의 서식 패널에 글꼴이 나타납니다. 이 패널에서 새 글꼴을 사용하여 통합 문서 또는 워크시트 수준에서 글꼴을 변경할 수 있습니다. 자세한 내용은 [통합 문서 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_workbook.htm), [워크시트 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm) 및 [텍스트 및 숫자 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific.htm)을 참조하십시오.

## 사용자 지정 글꼴 게시

사용자 지정 글꼴을 사용하여 통합 문서를 올바르게 게시하려면 작성자와 게시된 통합 문서의 상호 작용 방식에 대해 이해해야 합니다.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/Font_Flow_2.png" alt="서버, 데스크톱, 커넥터 및 Tableau 간의 연결을 보여주는 다이어그램입니다."></p></td><td><h4>사용자 지정 글꼴 게시 워크플로우</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 통합 문서를 만듭니다.</p><p><span class="uicontrol">또는</span></p></li><li value="2"><p>웹 작성을 사용하여 통합 문서를 만듭니다.</p></li></ol><p><span class="uicontrol">결과</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>통합 문서를 Tableau Server에 게시합니다.</p><p><span class="uicontrol">또는</span></p></li><li value="4"><p>통합 문서를 Tableau Cloud에 게시합니다.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>조건</h4></td><td><h4>결과</h4></td></tr><tr><td><p><span class="uicontrol">A</span>- <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 통합 문서를 만듭니다.</p></td><td><p>컴퓨터에 설치된 모든 글꼴을 통합 문서에서 사용할 수 있습니다.</p></td></tr><tr><td><p><span class="uicontrol">B</span>- 웹 작성을 사용하여 통합 문서를 만듭니다.</p></td><td><p>Tableau Server 또는 Tableau Cloud에 설치된 글꼴만 텍스트 서식 작성 시 작동합니다.</p></td></tr><tr><td><p><span class="uicontrol">C</span>- 통합 문서를 Tableau Server에 게시합니다.</p></td><td><p>모든 사용자 지정 글꼴을 모든 서버 노드에서 설치해야 합니다.</p><p>Tableau Server에 글꼴이 설치되지 않은 경우 설치되지 않은 글꼴은 게시할 때 대체 글꼴로 바뀝니다.</p></td></tr><tr><td><p><span class="uicontrol">D</span>- 통합 문서를 Tableau Cloud에 게시합니다.</p></td><td><p>Tableau Cloud가 지원하는 글꼴만 나타납니다.</p><p>통합 문서에서 지원되지 않는 글꼴은 게시할 때 대체 글꼴로 바뀝니다. 지원되는 글꼴 목록은 <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">기술 자료: Tableau Public 또는 Tableau Online에 게시한 후 글꼴이 예상대로 표시되지 않음</a>을 참조하십시오.</p></td></tr></tbody></table>

### 게시된 통합 문서의 사용자 지정 글꼴 문제 해결

게시된 후 게시된 통합 문서의 모든 Viewer(뷰어)는 사용하는 컴퓨터에 사용자 지정 글꼴을 설치해야 합니다. 그러므로 Tableau 글꼴 또는 웹 적합 글꼴 중 하나로 글꼴을 제한하는 것이 가장 좋습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="문제">문제</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="가능한-솔루션">가능한 솔루션</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>일부 글꼴은 뷰에서 정확하게 표시되지만 일부는 그렇지 않습니다.</p></td><td class="BodyD-Column1-Body1">뷰에 마크가 많은 경우 서버는 서버 측에서 마크를 렌더링하고 마크를 정적 이미지로 표시합니다. 이로 인해 뷰의 일부 글꼴이 뷰의 나머지 부분과 다르게 표시될 수 있습니다. 이 문제를 해결하려면 각 뷰의 마크 수를 줄이십시오.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>글꼴의 간격이 Viewer(뷰어)마다 다르게 나타납니다.</p></td><td class="BodyD-Column1-Body2">Viewer(뷰어)의 컴퓨터에 사용자 지정 글꼴이 설치된 경우 Viewer(뷰어)는 정확하게 표시된 글꼴을 볼 수 있습니다. 그러나 각 브라우저에서 글꼴을 렌더링할 때 사용하는 방법이 약간씩 다르기 때문에 브라우저에 따라 글꼴이 조금씩 다르게 표시될 수 있습니다.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>글꼴이 Viewer(뷰어)에 따라 다르게 표시됩니다.</p></td><td class="BodyA-Column1-Body1">Viewer(뷰어)의 컴퓨터에 사용자 지정 글꼴이 설치되지 않은 경우 통합 문서의 설치되지 않은 모든 글꼴은 브라우저가 선택한 대체 글꼴로 바뀝니다.</td></tr></tbody></table>