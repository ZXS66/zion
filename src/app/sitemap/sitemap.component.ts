import { Component, OnInit } from "@angular/core";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faGrin, faHeart } from "@fortawesome/free-solid-svg-icons";
import {
	faCircle,
	faMap,
	faSnowflake,
	faStopCircle,
	faUser,
} from "@fortawesome/free-regular-svg-icons";

@Component({
	selector: "app-sitemap",
	templateUrl: "./sitemap.component.html",
	styleUrls: ["./sitemap.component.css"],
	standalone: false
})
export class SitemapComponent implements OnInit {
	sitemap: SitemapNode[] = [
		new SitemapGroup("lab", "experimental and interesting pages", [
			new SitemapItem(
				"/lab/emoji",
				"Emoji Viewer",
				"list all emojis in one page (updated to Unicode v14.0)",
				faGrin,
			),
			new SitemapItem(
				"/lab/weather",
				"Weather Forecast",
				"view live weather and forecast by city",
				faSnowflake,
			),
			new SitemapItem(
				"/lab/unsubscribe",
				"Abort Request",
				"how to abort a request in angular and rxjs?",
				faStopCircle,
			),
		]),
		new SitemapGroup(
			"大明朝皇帝及其子嗣",
			"",
			[
				new SitemapItem(
					"/ming/list",
					"清单",
					"查阅、搜索",
					faUser,
				),
			]),
		// new SitemapItem('/sitemap', 'Sitemap', 'all pages within the application (site)', faMap)
	];

	/** icon for the link which does not assigned */
	noIcon = faCircle;

	constructor() {
	}

	ngOnInit(): void { }
}
/** sitemap group of links */
class SitemapGroup {
	constructor(
		/** group name */
		public name: string,
		public introduction = "",
		public children: SitemapNode[] = [],
	) { }
}

/** sitemap link item */
class SitemapItem {
	constructor(
		/** URL of the link */
		public link: string,
		/** name of the link */
		public name: string = "",
		/** brief of the link */
		public introduction: string = "",
		public icon: IconDefinition = null,
	) { }
}

type SitemapNode = SitemapGroup | SitemapItem;