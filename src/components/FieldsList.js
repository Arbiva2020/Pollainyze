import { FlatList } from 'react-native';

function FieldsList({fields}) {
    return <FlatList data={fields} />
}

export default FieldsList;