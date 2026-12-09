import React from 'react';
import TradingViewWidget from "@/homePage/TradingViewWidget";
import {
    HEATMAP_WIDGET_CONFIG,
    MARKET_DATA_WIDGET_CONFIG,
    MARKET_OVERVIEW_WIDGET_CONFIG,
    TOP_STORIES_WIDGET_CONFIG
} from "@/lib/constants";


const Page = () => {
    const scriptURL = "https://s3.tradingview.com/external-embedding/embed-widget-"
    return (
        <div className={"flex home-wrapper min-h-screen"}>
            <section className="grid w-full gap-8 home-section">
                <div className="md:col-span-1 xl:col-span-1">
                    <TradingViewWidget
                        title="market Overview"
                        scriptUrl={`${scriptURL}market-overview.js`}
                        config={MARKET_OVERVIEW_WIDGET_CONFIG}
                        className="custom-chart"
                    />
                </div>
                <div className="md:col-span-1 xl:col-span-2">
                    <TradingViewWidget
                        title="Stock Heatmap"
                        scriptUrl={`${scriptURL}stock-heatmap.js`}
                        config={HEATMAP_WIDGET_CONFIG}
                        className="custom-chart"
                    />

                </div>
            </section>
            <section className="grid w-full gap-8 home-section">
                <div className="h-full md:col-span-1 xl:col-span-1">
                    <TradingViewWidget
                        scriptUrl={`${scriptURL}timeline.js`}
                        config={TOP_STORIES_WIDGET_CONFIG}
                    />
                </div>
                <div className="h-full md:col-span-1 xl:col-span-2">
                    <TradingViewWidget
                        scriptUrl={`${scriptURL}market-quotes.js`}
                        config={MARKET_DATA_WIDGET_CONFIG}
                    />

                </div>
            </section>
        </div>
    );
};

export default Page;