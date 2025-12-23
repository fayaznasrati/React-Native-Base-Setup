import { Ionicons } from '@expo/vector-icons';

export function TabBarIcon(props: {
  name: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  className?: string;
}) {
  return (
    <Ionicons 
      size={28} 
      name={props.name} 
      color={props.color} 
      style={{ marginBottom: -3 }} 
    />
  );
}