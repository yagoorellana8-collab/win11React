import React from "react";
import { useSelector } from "react-redux";
import { ToolBar } from "../../utils/general";
import "./tabs.scss";
import "./tabs2.scss";
import "./wnapp.scss";

export * from "./apps/about";
export * from "./apps/calculator";
export * from "./apps/camera";
export * from "./apps/discord";
export * from "./apps/edge";
export * from "./apps/explorer";
export * from "./apps/getstarted";
export * from "./apps/notepad";
export * from "./apps/settings";
export * from "./apps/spotify";
export * from "./apps/store";
export * from "./apps/taskmanager";
export * from "./apps/terminal";
export * from "./apps/whiteboard";

export const ScreenPreview = () => {
  const tasks = useSelector((state) => state.taskbar);

  return (
    <div className="prevCont" style={{ left: tasks.prevPos + "%" }}>
      <div className="prevScreen" id="prevApp" data-show={tasks.prev && false}>
        <div id="prevsc"></div>
      </div>
    </div>
  );
};
export const GameWindow = () => {
  const apps = useSelector((state) => state.apps);
  const gameApps = Object.keys(apps).filter(
    (key) => apps[key]?.data?.type === "iframe" && !apps[key]?.hide
  );

  return (
    <>
      {gameApps.map((key) => {
        const wnapp = apps[key];
        return (
          <div
            key={key}
            className="floatTab dpShad"
            data-size={wnapp.size}
            data-max={wnapp.max}
            style={{
              ...(wnapp.size === "cstm" ? wnapp.dim : null),
              zIndex: wnapp.z,
            }}
            data-hide={wnapp.hide}
            id={wnapp.icon + "App"}
          >
            <ToolBar
              app={wnapp.action}
              icon={wnapp.icon}
              size={wnapp.size}
              name={wnapp.name}
            />
            <div className="windowScreen flex flex-col" data-dock="true">
              <iframe
                src={wnapp.data.url}
                title={wnapp.name}
                className="w-full h-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        );
      })}
    </>
  );
};
