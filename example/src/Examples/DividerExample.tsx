import { FlatList, StyleSheet } from 'react-native';

import { Divider, List, useTheme } from 'react-native-paper';

import ScreenWrapper from '../ScreenWrapper';

const items = ['Apple', 'Banana', 'Coconut', 'Lemon', 'Mango', 'Peach'];

const PinkDivider = () => <Divider style={styles.pink} />;

const DividerExample = () => {
  const { colors } = useTheme();

  return (
    <ScreenWrapper withScrollView={false}>
      <FlatList
        style={{ backgroundColor: colors?.background }}
        renderItem={({ item }) => <List.Item title={item} />}
        keyExtractor={(item) => item}
        ItemSeparatorComponent={PinkDivider}
        data={items}
        alwaysBounceVertical={false}
      />
    </ScreenWrapper>
  );
};

DividerExample.title = 'Divider';

const styles = StyleSheet.create({
  pink: {
    height: 1,
    backgroundColor: '#E91E63',
  },
});

export default DividerExample;
