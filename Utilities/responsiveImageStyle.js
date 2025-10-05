import React from 'react';
import {useWindowDimensions} from 'react-native';
export function useResponsiveImageStyle(widthPercent, heightPercent) {
  const {width, height} = useWindowDimensions();
  console.log(width, height);
  return {
    width: width * widthPercent,
    height: height * heightPercent,
  };
}
